# Deployment Guide

## Overview

This guide covers how to deploy the Mihajlo project to various hosting platforms. The project consists of static HTML/CSS/JavaScript files, making it easy to deploy to any web hosting service.

## Prerequisites

- Git installed on your computer
- A code editor (VS Code, Sublime Text, etc.)
- Web browser for testing

## GitHub Pages (Recommended)

GitHub Pages is the easiest way to deploy this project since it's already a GitHub repository.

### Setup Process

#### Step 1: Verify Repository
Ensure your repository is public or you have GitHub Pro/Team (for private repo Pages).

#### Step 2: Configure GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll to **Pages** section (left sidebar)
4. Under **Source**, select:
   - Branch: `main` (or your default branch)
   - Folder: `/ (root)`
5. Click **Save**

#### Step 3: Wait for Deployment
- GitHub will build and deploy your site
- Check the Actions tab for build status
- Site will be available at: `https://username.github.io/repository-name`

#### Step 4: Custom Domain (Optional)
If you have a custom domain (like `mihajlo.urukalo.com`):

1. Add your domain in the **Custom domain** field
2. Click **Save**
3. Configure DNS settings with your domain provider:

**For root domain (example.com):**
```
Type: A
Name: @
Value: 185.199.108.153
Value: 185.199.109.153
Value: 185.199.110.153
Value: 185.199.111.153
```

**For subdomain (www.example.com):**
```
Type: CNAME
Name: www
Value: username.github.io
```

4. Enable **Enforce HTTPS** after DNS propagates (24-48 hours)

### Update CNAME File
Update the `CNAME` file in your repository root:
```
your-domain.com
```

Commit and push:
```bash
git add CNAME
git commit -m "Update custom domain"
git push
```

### Deployment Workflow
Every push to the main branch will automatically redeploy your site.

```bash
# Make changes
git add .
git commit -m "Update content"
git push origin main

# GitHub Actions will automatically deploy
```

## Netlify

Netlify offers continuous deployment with many features like form handling and serverless functions.

### Deploy via Git

#### Step 1: Sign Up
1. Go to [netlify.com](https://netlify.com)
2. Sign up (can use GitHub account)

#### Step 2: New Site
1. Click **Add new site** → **Import an existing project**
2. Choose **GitHub**
3. Authorize Netlify
4. Select your repository

#### Step 3: Configure Build
- **Branch to deploy:** main
- **Build command:** (leave empty)
- **Publish directory:** (leave empty or `.`)

#### Step 4: Deploy
- Click **Deploy site**
- Netlify will assign a random URL
- Site will be live in seconds

#### Step 5: Custom Domain (Optional)
1. Go to **Site settings** → **Domain management**
2. Click **Add custom domain**
3. Follow DNS configuration instructions

### Deploy via Drag & Drop

#### Quick Method:
1. Go to [netlify.com/drop](https://app.netlify.com/drop)
2. Drag your project folder
3. Site deploys instantly
4. Get a temporary URL

**Note:** This method doesn't support continuous deployment.

## Vercel

Vercel is optimized for modern web projects with excellent performance.

### Deployment Steps

#### Step 1: Sign Up
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub

#### Step 2: Import Project
1. Click **Add New** → **Project**
2. Import your GitHub repository
3. Vercel auto-detects configuration

#### Step 3: Configure
- **Framework Preset:** Other
- **Root Directory:** ./
- **Build Command:** (leave empty)
- **Output Directory:** (leave empty)

#### Step 4: Deploy
- Click **Deploy**
- Wait for deployment (usually < 1 minute)
- Get production URL

#### Step 5: Custom Domain
1. Go to project **Settings** → **Domains**
2. Add your domain
3. Configure DNS with provided values

### Automatic Deployments
Vercel automatically deploys:
- Production: Pushes to main branch
- Preview: Pull requests and other branches

## Cloudflare Pages

Cloudflare Pages offers free hosting with excellent performance and CDN.

### Deployment Steps

#### Step 1: Sign Up
1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Sign up or log in

#### Step 2: Create Project
1. Click **Create a project**
2. Connect to GitHub
3. Select repository

#### Step 3: Configure Build
- **Production branch:** main
- **Build command:** (leave empty)
- **Build output directory:** /

#### Step 4: Deploy
- Click **Save and Deploy**
- Wait for deployment
- Get `.pages.dev` URL

#### Step 5: Custom Domain
1. Go to **Custom domains**
2. Add your domain
3. Cloudflare handles DNS automatically (if domain is on Cloudflare)

## Traditional Web Hosting

If you have traditional web hosting (cPanel, FTP access), you can upload files directly.

### Via FTP

#### Step 1: Get FTP Credentials
- Host: ftp.yourhost.com
- Username: your-username
- Password: your-password
- Port: 21 (or 22 for SFTP)

#### Step 2: Connect
Use an FTP client:
- [FileZilla](https://filezilla-project.org/) (Free)
- [Cyberduck](https://cyberduck.io/) (Free)
- [WinSCP](https://winscp.net/) (Windows, Free)

#### Step 3: Upload Files
1. Connect to your server
2. Navigate to public_html or www folder
3. Upload all project files:
   - index.html
   - igra.html
   - dj.html
   - media/ folder
   - CNAME (optional)

#### Step 4: Set Permissions
Ensure files have correct permissions:
- Folders: 755
- Files: 644

### Via cPanel File Manager

1. Log into cPanel
2. Open **File Manager**
3. Navigate to `public_html`
4. Click **Upload**
5. Select all project files
6. Click **Upload**

## Firebase Hosting

Google's Firebase offers free hosting with a generous quota.

### Prerequisites
```bash
npm install -g firebase-tools
```

### Deployment Steps

#### Step 1: Login
```bash
firebase login
```

#### Step 2: Initialize
```bash
cd /path/to/your/project
firebase init hosting
```

Answer prompts:
- **Public directory:** . (current directory)
- **Configure as single-page app:** No
- **Set up automatic builds with GitHub:** Optional
- **Overwrite index.html:** No

#### Step 3: Deploy
```bash
firebase deploy
```

#### Step 4: Access Site
- URL provided in terminal
- Format: `https://project-id.web.app`

### Custom Domain
```bash
firebase hosting:site:create your-site-name
firebase target:apply hosting production your-site-name
```

Update `firebase.json` and deploy.

## AWS S3 + CloudFront

For advanced users who want AWS infrastructure.

### Setup Steps

#### Step 1: Create S3 Bucket
1. Go to S3 in AWS Console
2. Create bucket (e.g., `my-website-bucket`)
3. Uncheck "Block all public access"

#### Step 2: Enable Static Website Hosting
1. Go to bucket **Properties**
2. Enable **Static website hosting**
3. Index document: `index.html`
4. Error document: `index.html` (optional)

#### Step 3: Set Bucket Policy
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::my-website-bucket/*"
    }
  ]
}
```

#### Step 4: Upload Files
Use AWS CLI:
```bash
aws s3 sync . s3://my-website-bucket --delete
```

#### Step 5: CloudFront (Optional)
1. Create CloudFront distribution
2. Origin: Your S3 bucket endpoint
3. Configure SSL certificate
4. Set up custom domain

## Docker (Advanced)

For containerized deployment.

### Create Dockerfile
```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Build and Run
```bash
docker build -t mihajlo-website .
docker run -d -p 80:80 mihajlo-website
```

### Docker Compose
```yaml
version: '3'
services:
  web:
    build: .
    ports:
      - "80:80"
    volumes:
      - ./:/usr/share/nginx/html
```

Run:
```bash
docker-compose up -d
```

## Performance Optimization

### Before Deployment

#### 1. Optimize Images
```bash
# Install optimization tools
npm install -g imagemin-cli

# Optimize images
imagemin media/*.png --out-dir=media
imagemin media/*.jpg --out-dir=media
```

#### 2. Minify CSS
Use online tools or:
```bash
npm install -g clean-css-cli
cleancss -o media/style.min.css media/style.css
```

Update HTML to use minified version.

#### 3. Minify HTML
```bash
npm install -g html-minifier
html-minifier --collapse-whitespace --remove-comments \
  --minify-css true --minify-js true \
  -o index.min.html index.html
```

### After Deployment

#### Enable Compression
Most platforms enable this automatically. For manual servers:

**Nginx:**
```nginx
gzip on;
gzip_types text/css application/javascript image/svg+xml;
```

**Apache (.htaccess):**
```apache
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript
</IfModule>
```

#### Set Cache Headers
```apache
# Apache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
</IfModule>
```

## Continuous Deployment

### GitHub Actions (Automatic)
GitHub Pages uses Actions automatically. For other platforms:

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Netlify
        uses: netlify/actions/cli@master
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
        with:
          args: deploy --prod
```

## Monitoring

### Check Site Status
- [UptimeRobot](https://uptimerobot.com/) - Free monitoring
- [Pingdom](https://www.pingdom.com/) - Performance monitoring
- [StatusCake](https://www.statuscake.com/) - Uptime checks

### Analytics
Add tracking to `index.html`:

**Google Analytics:**
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## Troubleshooting

### Common Issues

#### 404 Errors
- Verify file names match case-sensitive URLs
- Check that index.html is in the root

#### Images Not Loading
- Verify paths are relative (not absolute file paths)
- Check files are uploaded to correct directories

#### Custom Domain Not Working
- Wait 24-48 hours for DNS propagation
- Verify DNS records are correct
- Check CNAME file matches domain

#### CSS Not Applied
- Clear browser cache
- Check file paths in HTML
- Verify CSS file uploaded correctly

## Security

### HTTPS
Always enable HTTPS:
- GitHub Pages: Auto-enabled with custom domain
- Netlify: Auto-enabled
- Vercel: Auto-enabled
- Traditional hosting: Install SSL certificate (Let's Encrypt)

### Headers
Add security headers:
```
X-Frame-Options: SAMEORIGIN
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
```

## Backup Strategy

### Regular Backups
```bash
# Automated backup script
git pull origin main
tar -czf backup-$(date +%Y%m%d).tar.gz *
```

### Version Control
- Always commit changes to Git
- Create tags for releases
- Use branches for major changes

## Cost Comparison

| Platform | Free Tier | Best For |
|----------|-----------|----------|
| GitHub Pages | 100GB bandwidth/month | Open source, simple sites |
| Netlify | 100GB bandwidth/month | Continuous deployment |
| Vercel | 100GB bandwidth/month | Performance focused |
| Cloudflare Pages | Unlimited bandwidth | High traffic sites |
| Firebase | 10GB/month | Google ecosystem users |
| AWS S3 | 5GB storage, 15GB transfer | Enterprise needs |

## Summary

**Easiest:** GitHub Pages (already configured)
**Most Features:** Netlify or Vercel
**Best Performance:** Cloudflare Pages
**Enterprise:** AWS S3 + CloudFront

Choose based on your needs, experience level, and traffic expectations.
