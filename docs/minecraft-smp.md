# Minecraft World Map SMP Website Documentation

## Overview

The main page (`index.html`) is a professional landing page for a Minecraft server community. It features a modern, responsive design with multiple sections showcasing server features, community information, and connection details.

## Sections

### 1. Navigation Bar

**Desktop Navigation:**
- Logo with link to home
- Links to Minecraft Wiki
- Links to Minecraft.net
- Community section (scroll to Discord)
- About Us section
- Join Us call-to-action button

**Mobile Navigation:**
- Hamburger menu icon
- Collapsible menu with same links
- Touch-optimized layout

### 2. Hero Section (Main1)

**Features:**
- Large world map image background
- Project title: "Minecraft World Map SMP"
- IP address display with copy-to-clipboard functionality
- Click confirmation popup
- Scroll down arrow for navigation

**IP Copy Functionality:**
```javascript
// Copies "play.example.com" to clipboard
// Shows confirmation popup for 1 second
```

### 3. Features Section (Main2)

Displays server features in a grid layout:

1. **Countries** - Join existing countries
2. **Economy** - Work or build for countries
3. **Warrior** - Combat and territory defense
4. **Politics** - Diplomacy and influence
5. **Builder** - Construction and architecture

Each feature includes:
- Icon/image
- Title
- Description text

### 4. Discord Section (Main4)

**Components:**
- Headline: "Join the Discord"
- Discord widget iframe (embedded invite)
- Benefits list:
  - Meet other players
  - Ask questions
  - Get notified about updates
  - Give feedback
- Join button with Discord invite link

**Discord Link:** https://discord.gg/NwqhXuMXeM

### 5. Team Section (Main5)

**Owner Section:**
- Owner profile with custom styling
- Name: Mihajlo
- Role badge: [Owner]
- Profile link
- Description

**Admin Section:**
- Admin profiles
- Role badge: [Admin]
- Customizable names and descriptions

**Supporter Section:**
- Grid of supporter profiles
- Role badge: [Supporter]
- 4 supporter slots (customizable)

### 6. Connection Information (Main3)

**Java Edition:**
- IP: play.example.com
- Version: 1.20.1

**Bedrock Edition:**
- IP: be.example.com
- Port: 69420

### 7. Footer

Credits and attribution to original template creator (FQQD) and editor (Mihajlo).

## Styling

The website uses a custom stylesheet (`media/style.css`) that includes:
- Responsive breakpoints for mobile/tablet/desktop
- Custom color scheme matching Minecraft aesthetics
- Smooth scroll behavior
- Hover effects and transitions
- Grid and flexbox layouts

## Dependencies

1. **jQuery 3.5.1** - For UI interactions and animations
2. **Font Awesome 4.7.0** - Icon library for navigation
3. **Bunny Fonts** - Space Grotesk font family
4. **Custom CSS** - `media/style.css`

## JavaScript Features

### Smooth Scrolling
```javascript
// Enables smooth scrolling to sections
// Works with anchor links (#about, #discord, #join)
```

### Mobile Menu Toggle
```javascript
// Shows/hides mobile navigation menu
// Triggered by hamburger icon click
```

### Clipboard Functionality
```javascript
// Copies server IP to clipboard
// Shows confirmation popup
// Uses Navigator Clipboard API
```

## Assets

**Images:**
- `media/World-Map-SMP-17-11-2024.png` - Hero background
- `media/logo_small.png` - Site logo
- `media/downarrow.png` - Scroll indicator
- `media/placeholder.png` - Feature placeholders
- `media/librerian.avif` - Politics feature image
- `media/member_placeholder.webp` - Profile avatars

## Customization

To customize the website:

1. **Update Server IP**: Change "play.example.com" in lines 58, 65, and 210
2. **Update Discord Link**: Change Discord invite URL in line 136
3. **Update Team Members**: Modify lines 145-196 with real names and descriptions
4. **Update Images**: Replace images in `media/` folder
5. **Update Colors**: Edit `media/style.css` for color scheme changes
6. **Update Content**: Modify text content in HTML sections

## Known Issues

- Line 107: Invalid file path (`file:///C:/Users/mihaj/...`) should be replaced with valid image
- Placeholder content should be replaced with actual server information
- Example.com URLs should be replaced with real links

## SEO Considerations

Current meta tags:
- Charset: UTF-8
- Viewport: Responsive design enabled
- Title: "Mihajlo world map"

**Recommended additions:**
- Meta description
- Open Graph tags for social sharing
- Favicon link
- Keywords meta tag

## Accessibility

**Current features:**
- Alt text on images
- Semantic HTML structure
- Keyboard navigation support

**Recommended improvements:**
- ARIA labels for interactive elements
- Focus indicators
- Skip to content link
- Color contrast verification
