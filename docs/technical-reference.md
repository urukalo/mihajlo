# Technical Reference

## File Structure

### HTML Files

#### index.html
- **Purpose:** Main Minecraft SMP server website
- **Size:** ~10KB
- **Dependencies:** jQuery, Font Awesome, Bunny Fonts, style.css
- **Key Features:** Responsive navbar, smooth scrolling, clipboard API, Discord widget

#### igra.html
- **Purpose:** Ping Pong game
- **Size:** ~5KB
- **Dependencies:** None (standalone)
- **Key Features:** Canvas rendering, keyboard/touch input, AI opponent

#### dj.html
- **Purpose:** Personal page
- **Size:** ~1KB
- **Dependencies:** None (standalone)
- **Key Features:** Simple HTML with inline styles

### CSS Files

#### media/style.css
- **Purpose:** Main stylesheet for index.html
- **Architecture:** 
  - Mobile-first responsive design
  - Flexbox and Grid layouts
  - CSS custom properties (likely)
  - Media queries for breakpoints
- **Sections:**
  - Navigation styles (desktop and mobile)
  - Hero section (main1)
  - Features grid (main2)
  - Join section (main3)
  - Discord section (main4)
  - Team section (main5)
  - Footer styles

### JavaScript

#### Inline JavaScript in index.html

**Mobile Navigation Toggle**
```javascript
function mobile_navbar_link_hider()
// Toggles mobile menu visibility
// Target: #mobile_navbar_links
```

**Clipboard Copy Function**
```javascript
function copyText()
// Uses Navigator.clipboard.writeText()
// Copies server IP to clipboard
```

**jQuery Popup Animation**
```javascript
$('.main1_ipcopier').click(function() { ... })
// Shows confirmation popup
// Auto-removes after 1 second
```

**Smooth Scroll**
```javascript
document.querySelectorAll('.scroll')
// Adds smooth scrolling to anchor links
// Uses window.scrollTo() with behavior: 'smooth'
```

#### Inline JavaScript in igra.html

**Game Loop**
```javascript
function gameLoop()
// Main game loop using requestAnimationFrame
// 60 FPS rendering
```

**Event Handlers**
- `keydown` / `keyup` - Keyboard controls
- `touchstart` / `touchmove` / `touchend` - Touch controls

### Assets

#### Images

**Logos:**
- `media/logo_small.png` - Navigation logo
- `media/logo.png` - Large logo (if exists)

**Backgrounds:**
- `media/World-Map-SMP-17-11-2024.png` - Hero background (1920x1080+ recommended)
- `media/bg.png` - Alternative background

**Feature Icons:**
- `media/placeholder.png` - Feature placeholder images
- `media/librerian.avif` - Politics feature image

**Team Avatars:**
- `media/member_placeholder.webp` - Default avatar

**UI Elements:**
- `media/downarrow.png` - Scroll indicator
- `media/favicon.png` - Browser favicon (not currently linked)

**Other:**
- `media/image.png` - Generic image
- `media/Mihajlo-03-11-2024.png` - Dated image asset

## API References

### Browser APIs Used

#### Navigator Clipboard API
```javascript
navigator.clipboard.writeText(text)
```
- **Purpose:** Copy text to clipboard
- **Browser Support:** Modern browsers
- **Fallback:** None currently implemented
- **Usage:** Copying server IP address

#### Canvas API
```javascript
const ctx = canvas.getContext("2d")
ctx.fillStyle = "color"
ctx.fillRect(x, y, width, height)
ctx.arc(x, y, radius, startAngle, endAngle)
```
- **Purpose:** 2D graphics rendering
- **Usage:** Ping pong game rendering

#### Touch Events API
```javascript
canvas.addEventListener("touchstart", callback)
canvas.addEventListener("touchmove", callback)
canvas.addEventListener("touchend", callback)
```
- **Purpose:** Mobile touch input
- **Usage:** Ping pong game mobile controls

#### Scroll Behavior API
```javascript
window.scrollTo({ top: offsetTop, behavior: 'smooth' })
```
- **Purpose:** Smooth scrolling animation
- **Usage:** Navigation anchor links

#### RequestAnimationFrame API
```javascript
requestAnimationFrame(gameLoop)
```
- **Purpose:** Optimized animation loop
- **Usage:** Ping pong game rendering

### External Libraries

#### jQuery 3.5.1
**CDN:** https://ajax.googleapis.com/ajax/libs/jquery/3.5.1/jquery.min.js

**Used For:**
- DOM manipulation
- Event handling
- Animation (popup)

**Methods Used:**
- `$(document).ready()`
- `$().click()`
- `$().after()`
- `$().remove()`

**Could Be Replaced:** Most jQuery usage could be replaced with vanilla JavaScript.

#### Font Awesome 4.7.0
**CDN:** https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css

**Used For:**
- Hamburger menu icon (fa-bars)

**Icon Used:**
```html
<i class="fa fa-bars"></i>
```

#### Bunny Fonts
**CDN:** https://fonts.bunny.net/css?family=Space+Grotesk:wght@500&display=swap

**Font:** Space Grotesk
**Weight:** 500
**Usage:** Primary website font

## Configuration

### Domain Configuration

#### CNAME File
```
mihajlo.urukalo.com
```
- **Purpose:** GitHub Pages custom domain
- **Format:** Single line with domain name
- **No Protocol:** Don't include https://

### Server Configuration

**Default Values (Placeholders):**
- **Java IP:** play.example.com
- **Java Version:** 1.20.1
- **Bedrock IP:** be.example.com
- **Bedrock Port:** 69420
- **Discord Invite:** https://discord.gg/NwqhXuMXeM

**To Update:** Search and replace these values in index.html

## Performance Considerations

### Load Time Optimization

**Current:**
- No image optimization
- No CSS/JS minification
- No lazy loading
- Multiple external resources (jQuery, Font Awesome, Fonts)

**Recommendations:**
1. Optimize images (use WebP, compress PNG)
2. Minify CSS and JavaScript
3. Lazy load images below the fold
4. Consider removing jQuery (replace with vanilla JS)
5. Self-host fonts for better control
6. Add resource hints (preconnect, prefetch)

### Rendering Performance

**Canvas Game:**
- 60 FPS target
- Uses requestAnimationFrame
- Minimal calculations per frame
- No performance issues expected

### Caching Strategy

**Current:** Default browser caching

**Recommended Headers:**
```
Cache-Control: public, max-age=31536000 (images)
Cache-Control: public, max-age=86400 (HTML)
Cache-Control: public, max-age=604800 (CSS/JS)
```

## Security Considerations

### Current Security

**Vulnerabilities:**
- No Content Security Policy
- No XSS protection headers
- External script loading without SRI

**Good Practices:**
- HTTPS via GitHub Pages
- No sensitive data in frontend
- No forms or user input processing

### Recommended Improvements

#### Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline' https://ajax.googleapis.com; 
               style-src 'self' 'unsafe-inline' https://fonts.bunny.net https://cdnjs.cloudflare.com;
               img-src 'self' https:;
               font-src 'self' https://fonts.bunny.net;">
```

#### Subresource Integrity (SRI)
Add integrity attributes to external scripts:
```html
<script src="https://ajax.googleapis.com/ajax/libs/jquery/3.5.1/jquery.min.js"
        integrity="sha384-..."
        crossorigin="anonymous"></script>
```

#### Security Headers
```
X-Frame-Options: SAMEORIGIN
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
```

## Browser Support Matrix

| Feature | Chrome | Firefox | Safari | Edge | IE11 |
|---------|--------|---------|--------|------|------|
| Main Site | ✓ | ✓ | ✓ | ✓ | ⚠️ |
| Clipboard API | ✓ | ✓ | ✓ | ✓ | ✗ |
| Canvas Game | ✓ | ✓ | ✓ | ✓ | ⚠️ |
| Touch Events | ✓ | ✓ | ✓ | ✓ | ✗ |
| Flexbox | ✓ | ✓ | ✓ | ✓ | ⚠️ |
| Grid Layout | ✓ | ✓ | ✓ | ✓ | ✗ |

**Legend:**
- ✓ Full support
- ⚠️ Partial support (may have issues)
- ✗ Not supported

## Testing

### Manual Testing Checklist

**Desktop:**
- [ ] Navigation links work
- [ ] Smooth scrolling functions
- [ ] IP copy works
- [ ] Discord widget loads
- [ ] All images load
- [ ] Responsive resize works
- [ ] No console errors

**Mobile:**
- [ ] Hamburger menu works
- [ ] Touch scrolling smooth
- [ ] All links accessible
- [ ] Discord widget mobile-friendly
- [ ] Images sized correctly
- [ ] No horizontal scroll

**Ping Pong Game:**
- [ ] Game loads and runs
- [ ] Keyboard controls work
- [ ] Touch controls work (mobile)
- [ ] Ball physics correct
- [ ] AI opponent functions
- [ ] No lag or stuttering

### Browser Testing

Test in:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari (iOS)
- Chrome Mobile (Android)

### Performance Testing

**Tools:**
- Lighthouse (Chrome DevTools)
- WebPageTest
- GTmetrix

**Metrics to Check:**
- First Contentful Paint < 1.8s
- Largest Contentful Paint < 2.5s
- Time to Interactive < 3.8s
- Cumulative Layout Shift < 0.1

## Troubleshooting

### Common Issues

#### Issue: Images Not Loading
**Symptoms:** Broken image icons
**Causes:** 
- Incorrect file path
- File not uploaded
- Case sensitivity issue
**Solution:** 
- Verify file exists in media/ folder
- Check path spelling and case
- Use relative paths

#### Issue: Clipboard Not Working
**Symptoms:** IP copy fails silently
**Causes:**
- Browser doesn't support Clipboard API
- Page not served over HTTPS
- Permission denied
**Solution:**
- Ensure HTTPS
- Add fallback for old browsers
- Check browser console for errors

#### Issue: Mobile Menu Not Working
**Symptoms:** Hamburger icon doesn't toggle menu
**Causes:**
- JavaScript error
- Font Awesome not loading
- CSS issue
**Solution:**
- Check browser console
- Verify Font Awesome CDN loads
- Test icon visibility

#### Issue: Game Not Running
**Symptoms:** Black screen, no movement
**Causes:**
- Canvas not supported
- JavaScript error
- Browser compatibility
**Solution:**
- Check console for errors
- Test in modern browser
- Verify canvas element exists

## Development Workflow

### Local Development
```bash
# Clone repository
git clone https://github.com/urukalo/mihajlo.git
cd mihajlo

# Open in browser
# On macOS:
open index.html

# On Linux:
xdg-open index.html

# On Windows:
start index.html
```

### Making Changes
```bash
# Create feature branch
git checkout -b feature/your-feature

# Make changes
# Test locally

# Commit changes
git add .
git commit -m "Description of changes"

# Push to GitHub
git push origin feature/your-feature

# Create Pull Request on GitHub
```

### Deployment
```bash
# Merge to main branch
git checkout main
git merge feature/your-feature

# Push to trigger deployment
git push origin main

# GitHub Pages auto-deploys
# Check: https://mihajlo.urukalo.com
```

## Version History

Based on git log:
- Latest: Updated title in index.html
- Original: MCServer-Web-Template by FQQD (2023)
- Edited: By Mihajlo (year not specified)

## Future Enhancements

### Suggested Features

**Main Website:**
1. Scoring/statistics display
2. Live player count
3. Server status indicator
4. News/updates section
5. Gallery/screenshots
6. Rules page
7. Application form
8. Vote/ranking integration

**Ping Pong Game:**
1. Score tracking
2. Difficulty levels
3. Two-player mode
4. Sound effects
5. Particle effects
6. Leaderboard
7. Pause menu
8. Mobile optimization

**Technical:**
1. Progressive Web App (PWA)
2. Offline functionality
3. Service worker caching
4. Image optimization
5. Code splitting
6. Analytics integration
7. A/B testing framework
8. Internationalization (i18n)

## Credits

- **Original Template:** [MCServer-Web-Template](https://github.com/FQQD/MCServer-Web-Template) by FQQD (2023)
- **Edited By:** Mihajlo
- **jQuery:** jQuery Foundation
- **Font Awesome:** Dave Gandy
- **Fonts:** Bunny Fonts (GDPR-friendly Google Fonts alternative)

## License

This project is based on an open-source template. Check the original repository for license information.
