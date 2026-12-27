const http = require("node:http");
const fs = require("node:fs");
const fsp = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");

const rootDirectory = __dirname;
const dataDirectory = path.join(rootDirectory, "data");
const ordersFile = path.join(dataDirectory, "paypal-orders.json");

const catalog = Object.freeze({
  "Common key": 1.99,
  "Epic key": 3.99,
  "Legendary key": 5.99,
  "Common crate": 2.50,
  "Epic crate": 4.99,
  "Legendary crate": 7.99,
  "OP Pass": 15.50
});

let accessToken;
let accessTokenExpiresAt = 0;
let orders = {};
let writeQueue = Promise.resolve();

function loadEnvironmentFile() {
  const envFile = path.join(rootDirectory, ".env");
  if (!fs.existsSync(envFile)) {
    return;
  }

  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const match = line.match(/^([^#=]+)=([\s\S]*)$/);
    if (!match || process.env[match[1].trim()] !== undefined) {
      continue;
    }
    process.env[match[1].trim()] = match[2].trim().replace(/^["']|["']$/g, "");
  }
}

loadEnvironmentFile();

const port = Number(process.env.PORT || 3000);
const appUrl = process.env.APP_URL || `http://localhost:${port}`;
const paypalApiBase = process.env.PAYPAL_API_BASE || "https://api-m.sandbox.paypal.com";
const paypalClientId = process.env.PAYPAL_CLIENT_ID;
const paypalClientSecret = process.env.PAYPAL_CLIENT_SECRET;
const paypalWebhookId = process.env.PAYPAL_WEBHOOK_ID;
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripeApiBase = process.env.STRIPE_API_BASE || "https://api.stripe.com/v1";

async function loadOrders() {
  await fsp.mkdir(dataDirectory, { recursive: true });
  try {
    orders = JSON.parse(await fsp.readFile(ordersFile, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
    await persistOrders();
  }
}

async function persistOrders() {
  const temporaryFile = `${ordersFile}.tmp`;
  await fsp.writeFile(temporaryFile, JSON.stringify(orders, null, 2));
  await fsp.rename(temporaryFile, ordersFile);
}

function saveOrders() {
  writeQueue = writeQueue.then(persistOrders);
  return writeQueue;
}

function sendJson(response, statusCode, value) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(value));
}

async function readRequestBody(request, limit = 1_000_000) {
  const chunks = [];
  let size = 0;

  for await (const chunk of request) {
    size += chunk.length;
    if (size > limit) {
      throw new Error("Request body is too large");
    }
    chunks.push(chunk);
  }

  return Buffer.concat(chunks);
}

async function readJsonBody(request) {
  const body = await readRequestBody(request);
  if (!body.length) {
    return {};
  }
  return JSON.parse(body.toString("utf8"));
}

function paypalCredentialError() {
  if (!paypalClientId || !paypalClientSecret) {
    return "PayPal credentials are not configured";
  }
  return null;
}

function stripeCredentialError() {
  if (!stripeSecretKey) {
    return "Stripe credentials are not configured";
  }
  return null;
}

function paypalWebhookError() {
  const credentialError = paypalCredentialError();
  if (credentialError) {
    return credentialError;
  }
  if (!paypalWebhookId) {
    return "PayPal webhook ID is not configured";
  }
  return null;
}

async function getPayPalAccessToken() {
  if (accessToken && Date.now() < accessTokenExpiresAt) {
    return accessToken;
  }

  const credentials = Buffer.from(`${paypalClientId}:${paypalClientSecret}`).toString("base64");
  const response = await fetch(`${paypalApiBase}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: "grant_type=client_credentials"
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(`PayPal authentication failed (${response.status})`);
  }

  accessToken = data.access_token;
  accessTokenExpiresAt = Date.now() + (data.expires_in - 60) * 1000;
  return accessToken;
}

async function paypalRequest(endpoint, options = {}) {
  const token = await getPayPalAccessToken();
  const response = await fetch(`${paypalApiBase}${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...options.headers
    }
  });
  const text = await response.text();
  const data = text ? JSON.parse(text) : {};

  if (!response.ok) {
    throw new Error(`PayPal request failed (${response.status})`);
  }
  return data;
}

async function stripeRequest(endpoint, options = {}) {
  const response = await fetch(`${stripeApiBase}${endpoint}`, {
    method: options.method || "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${stripeSecretKey}:`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
      ...options.headers
    },
    body: options.body
  });

  const text = await response.text();
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch (error) {
    throw new Error("Stripe returned an invalid response");
  }

  if (!response.ok) {
    throw new Error(data.error?.message || `Stripe request failed (${response.status})`);
  }
  return data;
}

function validateItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("At least one item is required");
  }

  const invalidItem = items.find(item => typeof item !== "string" || !catalog[item]);
  if (invalidItem) {
    throw new Error("An unknown item was requested");
  }

  return items;
}

function calculateTotal(items) {
  return items.reduce((sum, item) => sum + catalog[item], 0).toFixed(2);
}

async function createStripeCheckoutSession(request, response) {
  const configurationError = stripeCredentialError();
  if (configurationError) {
    sendJson(response, 503, { error: configurationError });
    return;
  }

  let body;
  try {
    body = await readJsonBody(request);
  } catch (error) {
    sendJson(response, 400, { error: "Invalid JSON body" });
    return;
  }

  let items;
  try {
    items = validateItems(body.items);
  } catch (error) {
    sendJson(response, 400, { error: error.message });
    return;
  }

  const amount = calculateTotal(items);
  const params = new URLSearchParams({
    mode: "payment",
    success_url: `${appUrl}/?checkout_success=true&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}/?checkout_cancel=true`,
    "metadata[items]": JSON.stringify(items)
  });
  params.append("allowed_payment_method_types[0]", "card");
  params.append("allowed_payment_method_types[1]", "paypal");

  items.forEach((item, index) => {
    params.append(`line_items[${index}][price_data][currency]`, "usd");
    params.append(`line_items[${index}][price_data][unit_amount]`, String(Math.round(catalog[item] * 100)));
    params.append(`line_items[${index}][price_data][product_data][name]`, item);
    params.append(`line_items[${index}][quantity]`, "1");
  });

  let session;
  try {
    session = await stripeRequest("/checkout/sessions", {
      body: params.toString()
    });
  } catch (error) {
    sendJson(response, 502, { error: "Could not create the secure checkout" });
    return;
  }

  if (!session.url) {
    sendJson(response, 502, { error: "Stripe checkout URL was not returned" });
    return;
  }

  orders[session.id] = {
    items,
    amount,
    status: "pending",
    ticket: null
  };
  await saveOrders();

  sendJson(response, 201, { checkoutUrl: session.url });
}

async function verifyStripeCheckoutSession(response, sessionId) {
  const order = orders[sessionId];
  if (!order) {
    sendJson(response, 404, { error: "Checkout session was not found" });
    return;
  }

  if (order.status !== "completed") {
    let session;
    try {
      session = await stripeRequest(`/checkout/sessions/${encodeURIComponent(sessionId)}`, {
        method: "GET"
      });
    } catch (error) {
      sendJson(response, 502, { error: "Could not verify the payment" });
      return;
    }

    if (session.payment_status !== "paid") {
      sendJson(response, 409, { error: "Payment has not been completed" });
      return;
    }

    order.status = "completed";
    await saveOrders();
  }

  if (!order.ticket) {
    const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const values = crypto.randomBytes(6);
    order.ticket = "#" + Array.from(values, value => characters[value % characters.length]).join("");
    await saveOrders();
  }

  sendJson(response, 200, {
    ticket: order.ticket,
    items: order.items,
    amount: order.amount
  });
}

async function createPayPalOrder(request, response) {
  const configurationError = paypalCredentialError();
  if (configurationError) {
    sendJson(response, 503, { error: configurationError });
    return;
  }

  let body;
  try {
    body = await readJsonBody(request);
  } catch (error) {
    sendJson(response, 400, { error: "Invalid JSON body" });
    return;
  }

  let items;
  try {
    items = validateItems(body.items);
  } catch (error) {
    sendJson(response, 400, { error: error.message });
    return;
  }

  const amount = calculateTotal(items);
  let order;
  try {
    order = await paypalRequest("/v2/checkout/orders", {
      method: "POST",
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [{
          amount: {
            currency_code: "USD",
            value: amount
          },
          description: items.join(", ")
        }],
        application_context: {
          brand_name: "Pepper PVP",
          user_action: "PAY_NOW",
          return_url: `${appUrl}/?paypal_return=true`,
          cancel_url: `${appUrl}/?paypal_cancel=true`
        }
      })
    });
  } catch (error) {
    sendJson(response, 502, { error: "Could not create PayPal order" });
    return;
  }

  const approvalLink = order.links?.find(link => link.rel === "approve");
  if (!approvalLink) {
    sendJson(response, 502, { error: "PayPal approval link was not returned" });
    return;
  }

  orders[order.id] = {
    items,
    amount,
    status: "pending",
    ticket: null
  };
  await saveOrders();

  sendJson(response, 201, {
    orderId: order.id,
    approvalUrl: approvalLink.href
  });
}

async function capturePayPalOrder(request, response) {
  let body;
  try {
    body = await readJsonBody(request);
  } catch (error) {
    sendJson(response, 400, { error: "Invalid JSON body" });
    return;
  }

  const orderId = body.orderId;
  if (!orders[orderId]) {
    sendJson(response, 404, { error: "PayPal order was not found" });
    return;
  }
  if (orders[orderId].status === "captured" || orders[orderId].status === "completed") {
    sendJson(response, 200, { status: orders[orderId].status });
    return;
  }

  try {
    const capture = await paypalRequest(`/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
      method: "POST"
    });
    if (capture.status === "COMPLETED") {
      orders[orderId].status = "captured";
      await saveOrders();
    }
  } catch (error) {
    sendJson(response, 502, { error: "Could not capture PayPal order" });
    return;
  }

  sendJson(response, 200, { status: orders[orderId].status });
}

function getPayPalOrderStatus(response, orderId) {
  const order = orders[orderId];
  if (!order) {
    sendJson(response, 404, { error: "PayPal order was not found" });
    return;
  }
  sendJson(response, 200, { status: order.status });
}

async function issueTicket(request, response) {
  let body;
  try {
    body = await readJsonBody(request);
  } catch (error) {
    sendJson(response, 400, { error: "Invalid JSON body" });
    return;
  }

  const order = orders[body.orderId];
  if (!order) {
    sendJson(response, 404, { error: "PayPal order was not found" });
    return;
  }
  if (order.status !== "completed") {
    sendJson(response, 409, { error: "Payment has not been verified" });
    return;
  }

  if (!order.ticket) {
    const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const values = crypto.randomBytes(6);
    order.ticket = "#" + Array.from(values, value => characters[value % characters.length]).join("");
    await saveOrders();
  }

  sendJson(response, 200, {
    ticket: order.ticket,
    items: order.items,
    amount: order.amount
  });
}

function getWebhookOrderId(event) {
  if (event.type === "CHECKOUT.ORDER.COMPLETED") {
    return event.resource?.id;
  }
  return event.resource?.supplementary_data?.related_ids?.order_id;
}

async function handlePayPalWebhook(request, response) {
  const configurationError = paypalWebhookError();
  if (configurationError) {
    sendJson(response, 503, { error: configurationError });
    return;
  }

  let rawBody;
  try {
    rawBody = await readRequestBody(request);
  } catch (error) {
    sendJson(response, 400, { error: "Invalid webhook body" });
    return;
  }

  let event;
  try {
    event = JSON.parse(rawBody.toString("utf8"));
  } catch (error) {
    sendJson(response, 400, { error: "Invalid webhook JSON" });
    return;
  }

  const headers = request.headers;
  let verification;
  try {
    verification = await paypalRequest("/v1/notifications/verify-webhook-signature", {
      method: "POST",
      body: JSON.stringify({
        auth_algo: headers["auth-algo"],
        cert_url: headers["cert-url"],
        transmission_id: headers["transmission-id"],
        transmission_sig: headers["transmission-sig"],
        transmission_time: headers["transmission-time"],
        webhook_id: paypalWebhookId,
        webhook_event: event
      })
    });
  } catch (error) {
    sendJson(response, 400, { error: "Webhook signature verification failed" });
    return;
  }

  if (verification.verification_status !== "SUCCESS") {
    sendJson(response, 400, { error: "Webhook signature was not verified" });
    return;
  }

  if (
    event.type === "PAYMENT.CAPTURE.COMPLETED" ||
    event.type === "CHECKOUT.ORDER.COMPLETED"
  ) {
    const orderId = getWebhookOrderId(event);
    if (orders[orderId]) {
      orders[orderId].status = "completed";
      await saveOrders();
    }
  }

  sendJson(response, 200, { received: true });
}

async function serveStaticFile(request, response, url) {
  const requestedPath = url.pathname === "/" ? "/index.html" : url.pathname;
  let filePath;
  try {
    filePath = path.resolve(rootDirectory, `.${decodeURIComponent(requestedPath)}`);
  } catch (error) {
    sendJson(response, 400, { error: "Invalid path" });
    return;
  }

  if (!filePath.startsWith(rootDirectory + path.sep)) {
    sendJson(response, 403, { error: "Forbidden" });
    return;
  }

  try {
    const stat = await fsp.stat(filePath);
    if (!stat.isFile()) {
      sendJson(response, 404, { error: "Not found" });
      return;
    }
    const content = await fsp.readFile(filePath);
    const extension = path.extname(filePath);
    const contentTypes = {
      ".html": "text/html; charset=utf-8",
      ".css": "text/css; charset=utf-8",
      ".js": "text/javascript; charset=utf-8",
      ".svg": "image/svg+xml",
      ".png": "image/png",
      ".avif": "image/avif",
      ".webp": "image/webp"
    };
    response.writeHead(200, {
      "Content-Type": contentTypes[extension] || "application/octet-stream",
      "Cache-Control": "no-cache"
    });
    response.end(request.method === "HEAD" ? undefined : content);
  } catch (error) {
    sendJson(response, 404, { error: "Not found" });
  }
}

async function requestHandler(request, response) {
  const url = new URL(request.url, appUrl);

  if (request.method === "POST" && url.pathname === "/api/stripe/create-checkout-session") {
    await createStripeCheckoutSession(request, response);
    return;
  }
  if (request.method === "GET" && url.pathname.startsWith("/api/stripe/checkout-session/")) {
    const sessionId = decodeURIComponent(url.pathname.split("/").pop());
    await verifyStripeCheckoutSession(response, sessionId);
    return;
  }
  if (request.method === "POST" && url.pathname === "/api/paypal/create-order") {
    await createPayPalOrder(request, response);
    return;
  }
  if (request.method === "POST" && url.pathname === "/api/paypal/capture-order") {
    await capturePayPalOrder(request, response);
    return;
  }
  if (request.method === "GET" && url.pathname.startsWith("/api/paypal/order-status/")) {
    const orderId = decodeURIComponent(url.pathname.split("/").pop());
    getPayPalOrderStatus(response, orderId);
    return;
  }
  if (request.method === "POST" && url.pathname === "/api/paypal/issue-ticket") {
    await issueTicket(request, response);
    return;
  }
  if (request.method === "POST" && url.pathname === "/api/paypal/webhook") {
    await handlePayPalWebhook(request, response);
    return;
  }
  if (request.method === "GET" || request.method === "HEAD") {
    await serveStaticFile(request, response, url);
    return;
  }

  sendJson(response, 405, { error: "Method not allowed" });
}

async function startServer() {
  await loadOrders();
  const server = http.createServer((request, response) => {
    requestHandler(request, response).catch(error => {
      console.error(error);
      sendJson(response, 500, { error: "Unexpected server error" });
    });
  });

  server.listen(port, () => {
    console.log(`Pepper PVP server listening on ${appUrl}`);
  });
}

startServer().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
