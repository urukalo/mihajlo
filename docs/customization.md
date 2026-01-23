# Customization Guide

## Overview

This guide explains how to customize the Mihajlo project to fit your own needs, whether you're creating a website for your own Minecraft server or adapting it for another purpose.

## Minecraft SMP Website Customization

### 1. Server Information

#### Update Server IP
**Location:** `index.html`

Find and replace `play.example.com` with your actual server IP:
```html
<!-- Line 58: Hero section IP display -->
<span class="main1_ipcopier_text1">your-server-ip.com</span>

<!-- Line 65: Clipboard copy function -->
navigator.clipboard.writeText("your-server-ip.com");

<!-- Line 210: Java connection info -->
<a>your-server-ip.com</a>
```

#### Update Bedrock Information
**Location:** `index.html` (lines 223-224)
```html
<a>your-bedrock-ip.com</a>  <!-- Bedrock IP -->
<a>19132</a>                 <!-- Port number -->
```

#### Update Minecraft Version
**Location:** `index.html` (line 211)
```html
<a>1.20.1</a>  <!-- Change to your server version -->
```

### 2. Branding

#### Update Site Title
**Location:** `index.html` (line 7)
```html
<title>Your Server Name</title>
```

#### Update Logo
Replace these files in the `media/` folder:
- `logo_small.png` - Small logo for navigation bar
- `logo.png` - Large logo (if needed)

**Recommended sizes:**
- Small logo: 100-150px height
- Maintain aspect ratio

#### Update Hero Image
**Location:** `media/World-Map-SMP-17-11-2024.png`
- Replace with your server's world map or custom image
- Recommended size: 1920x1080px or larger
- Format: PNG for transparency

### 3. Content Customization

#### Main Description
**Location:** `index.html` (lines 53-54)
```html
<div class="main1_description">
  <a>Your Server<br>Custom Tagline</a>
</div>
```

#### Features Section
**Location:** `index.html` (lines 101-125)

Update each feature:
```html
<div class="main2_feature">
  <img class="main2_feature_img" alt="Feature" src="media/your-image.png">
  <a class="main2_feature_headline">Feature Name</a>
  <a class="main2_feature_text">Feature description</a>
</div>
```

**Tips:**
- Add or remove features by copying/deleting `main2_feature` divs
- Use consistent image sizes (recommend 200x200px)
- Keep descriptions concise

### 4. Community Integration

#### Discord Widget
**Location:** `index.html` (line 132)
```html
<iframe class="main4_dc_widget" 
        src="https://discord.com/widget?id=YOUR_SERVER_ID&theme=dark"
        width="350" height="500"></iframe>
```

**To get your Discord widget:**
1. Go to Discord Server Settings
2. Navigate to Widget section
3. Enable widget
4. Copy the widget URL

#### Discord Invite Link
**Location:** `index.html` (line 136)
```html
<a href="https://discord.gg/YOUR-INVITE-CODE" class="main4_dc_button_a">
```

### 5. Team Members

#### Owner Profile
**Location:** `index.html` (lines 146-152)
```html
<div class="main5_admins_div main5_admins_dev_type2">
  <img class="main5_admins_img" alt="Owner" src="media/owner-avatar.png">
  <div class="main5_admins_description_div">
    <a class="main5_admins_description_rank main5_admins_description_rank_owner">[Owner]</a>
    <a class="main5_admins_description_title" href="https://your-link.com">Your Name</a>
    <a class="main5_admins_description">Your description</a>
  </div>
</div>
```

#### Admin Profiles
**Location:** `index.html` (lines 154-161)
- Copy the admin div structure for each admin
- Update name, description, and avatar

#### Supporter Profiles
**Location:** `index.html` (lines 164-195)
- Modify existing supporter divs
- Add or remove supporters as needed

**Avatar recommendations:**
- Size: 200x200px
- Format: PNG or WebP
- Show player Minecraft skin or photo

### 6. Colors and Styling

#### Main Colors
**Location:** `media/style.css`

Find and update color values:
```css
/* Primary colors */
.main1 {
  background-color: #your-color;
}

/* Accent colors */
.desktop_navbar_link2 {
  background-color: #your-accent;
}

/* Text colors */
body {
  color: #your-text-color;
}
```

#### Fonts
**Location:** `index.html` (line 9)
```html
<link href="https://fonts.bunny.net/css?family=Your-Font:wght@500&display=swap">
```

Update CSS to use new font:
```css
body {
  font-family: 'Your Font', sans-serif;
}
```

### 7. Footer
**Location:** `index.html` (line 232)
```html
<a href="https://github.com/FQQD/MCServer-Web-Template" class="copyright">
  Made by FQQD 2023 - Edited by Your Name [2024]
</a>
```

## Ping Pong Game Customization

### Game Difficulty
**Location:** `igra.html` (lines 33-41)

```javascript
// Ball speed
let ballSpeedX = 5;  // Increase for faster game
let ballSpeedY = 5;

// Paddle size
let paddleHeight = 100;  // Decrease for harder game
let paddleWidth = 10;

// AI difficulty
let aiSpeed = 5;  // Increase for smarter AI
```

### Visual Style
**Location:** `igra.html` (lines 7-20)

```css
body {
  background-color: black;  /* Change background */
}

canvas {
  border: 2px solid white;  /* Change border */
}
```

**In JavaScript (line 45):**
```javascript
ctx.fillStyle = "white";  // Change ball/paddle color
```

### Canvas Size
**Location:** `igra.html` (line 23)
```html
<canvas id="gameCanvas" width="800" height="600"></canvas>
```

## Personal Page Customization

### dj.html
**Location:** `dj.html`

Simple customization:
```html
<!-- Background color (line 6) -->
body {
  background-color: blue;  /* Change color */
}

<!-- Content (line 15) -->
<p>Your custom text</p>

<!-- Image (line 16) -->
<img src="your-image-url.jpg" width="600" alt="Description">
```

## Domain Configuration

### Custom Domain Setup

#### Update CNAME file
**Location:** `CNAME` (root directory)
```
your-domain.com
```

#### GitHub Pages Settings
1. Go to repository Settings
2. Navigate to Pages section
3. Add custom domain
4. Enable HTTPS

#### DNS Configuration
Add these records to your domain:
```
Type: CNAME
Name: www (or @)
Value: username.github.io
```

## Asset Optimization

### Images
**Recommended formats:**
- PNG: Logos, graphics with transparency
- AVIF/WebP: Photos (better compression)
- SVG: Icons and simple graphics

**Optimization tips:**
- Compress images using tools like TinyPNG
- Use appropriate dimensions (no oversized images)
- Consider lazy loading for better performance

### CSS
**Location:** `media/style.css`

**Optimization:**
- Minify CSS for production
- Remove unused styles
- Use CSS variables for consistency

## Testing Your Changes

### Local Testing
1. Open `index.html` in a browser
2. Test all links and buttons
3. Check responsiveness (resize window)
4. Test on mobile device

### Cross-Browser Testing
Test on:
- Chrome
- Firefox
- Safari
- Edge
- Mobile browsers

### Checklist
- [ ] All images load correctly
- [ ] Links work properly
- [ ] IP copy function works
- [ ] Discord widget displays
- [ ] Mobile menu functions
- [ ] Smooth scrolling works
- [ ] Responsive design adapts
- [ ] No console errors

## Deployment

### GitHub Pages
1. Commit changes
2. Push to repository
3. Wait for GitHub Actions to deploy
4. Check live site

### Alternative Hosting
- Netlify: Drag and drop deployment
- Vercel: Connect GitHub repository
- Cloudflare Pages: Fast CDN delivery
- Traditional web hosting: Upload via FTP

## Common Issues

### Images Not Loading
- Check file paths are correct
- Ensure files are in `media/` folder
- Verify file extensions match

### Discord Widget Not Working
- Check server ID is correct
- Ensure widget is enabled in Discord
- Verify iframe src URL

### Mobile Menu Not Working
- Check JavaScript is enabled
- Verify Font Awesome is loading
- Test click event on icon

## Best Practices

1. **Keep backups** before making changes
2. **Test locally** before pushing to production
3. **Use descriptive** file names
4. **Optimize images** before uploading
5. **Validate HTML/CSS** using online tools
6. **Check mobile** responsiveness
7. **Update regularly** with fresh content
8. **Monitor performance** using browser tools

## Resources

### Tools
- [TinyPNG](https://tinypng.com/) - Image compression
- [Google Fonts](https://fonts.google.com/) - Font library
- [Font Awesome](https://fontawesome.com/) - Icon library
- [Can I Use](https://caniuse.com/) - Browser compatibility

### Inspiration
- [Minecraft Wiki](https://minecraft.wiki/)
- Other Minecraft server websites
- Gaming community sites

## Support

For help with customization:
1. Check this documentation
2. Review the original template: [MCServer-Web-Template](https://github.com/FQQD/MCServer-Web-Template)
3. Search for similar examples online
4. Ask in web development communities
