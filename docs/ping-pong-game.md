# Ping Pong Game Documentation

## Overview

`igra.html` is a classic ping pong game implemented using HTML5 Canvas. It features player vs AI gameplay with both keyboard and touch controls.

## Game Mechanics

### Canvas Setup
- **Dimensions:** 600x400 pixels
- **Border:** 2px solid white
- **Background:** Black
- **Rendering:** 2D context

### Game Elements

#### Ball
- **Radius:** 10 pixels
- **Color:** White
- **Starting Position:** Center of canvas (300, 200)
- **Speed:** 5 pixels per frame (X and Y directions)
- **Behavior:** 
  - Bounces off top and bottom walls
  - Bounces off paddles
  - Resets to center when out of bounds

#### Paddles
- **Dimensions:** 10px width × 100px height
- **Color:** White
- **Positions:**
  - Player (left): X=0, Y=centered
  - AI (right): X=590, Y=centered

#### Player Paddle
- **Speed:** 5 pixels per frame
- **Controls:** 
  - Keyboard: Arrow Up/Down
  - Touch: Touch and drag
- **Movement:** Stops at canvas boundaries

#### AI Paddle
- **Speed:** 5 pixels per frame
- **Behavior:** Follows ball Y position
- **Logic:** Moves toward ball's Y coordinate
- **Boundary Detection:** Stays within canvas

## Controls

### Keyboard Controls

```javascript
Arrow Up   → Move paddle up
Arrow Down → Move paddle down
```

**Implementation:**
- `keydown` event: Sets player speed
- `keyup` event: Stops player movement

### Touch Controls

**Mode 1: Touch Direction**
```javascript
// Touch above paddle center → Move up
// Touch below paddle center → Move down
```

**Mode 2: Touch and Drag**
```javascript
// Paddle follows touch Y position
// Direct control of paddle position
```

**Features:**
- `touchstart`: Initiates movement
- `touchmove`: Tracks finger position
- `touchend`: Stops movement
- `preventDefault()`: Prevents page scrolling

## Game Flow

### Initialization
1. Canvas and context setup
2. Variables initialization
3. Event listeners registration
4. Game loop start

### Game Loop

```javascript
function gameLoop() {
    1. Clear canvas
    2. Draw ball
    3. Draw paddles
    4. Update ball position
    5. Update player paddle
    6. Update AI paddle
    7. Request next frame
}
```

### Collision Detection

#### Wall Collision
```javascript
// Top wall
if (ballY - ballRadius < 0) → Bounce

// Bottom wall
if (ballY + ballRadius > canvas.height) → Bounce
```

#### Paddle Collision
```javascript
// Player paddle
if (ballX within paddle width AND ballY within paddle height)
    → Reverse ball direction

// AI paddle
if (ballX within paddle width AND ballY within paddle height)
    → Reverse ball direction
```

#### Out of Bounds
```javascript
// Left or right boundary
if (ballX out of canvas) → Reset ball
```

### Ball Reset
When ball goes out of bounds:
1. Return to center position
2. Reverse horizontal direction
3. Randomize vertical direction

## Code Structure

### Global Variables
```javascript
// Ball properties
ballX, ballY, ballRadius, ballSpeedX, ballSpeedY

// Paddle properties
paddleHeight, paddleWidth, playerY, aiY, playerSpeed, aiSpeed
```

### Functions

1. **drawBall()** - Renders ball on canvas
2. **drawPaddles()** - Renders both paddles
3. **updateBall()** - Updates ball position and collision
4. **resetBall()** - Resets ball to center
5. **updatePlayer()** - Updates player paddle position
6. **updateAI()** - Updates AI paddle logic
7. **gameLoop()** - Main game loop

### Event Listeners

1. **Keyboard Events**
   - `keydown`: Start paddle movement
   - `keyup`: Stop paddle movement

2. **Touch Events**
   - `touchstart`: Initiate touch control
   - `touchmove`: Track touch position
   - `touchend`: End touch control

## Customization Options

### Difficulty Settings

**Ball Speed:**
```javascript
let ballSpeedX = 5;  // Horizontal speed
let ballSpeedY = 5;  // Vertical speed
```

**AI Speed:**
```javascript
let aiSpeed = 5;  // AI paddle speed (higher = harder)
```

**Paddle Size:**
```javascript
let paddleHeight = 100;  // Paddle height (smaller = harder)
let paddleWidth = 10;    // Paddle width
```

### Visual Customization

**Colors:**
```javascript
// Change ball/paddle color
ctx.fillStyle = "white";  // Change to any color

// Change background
body { background-color: black; }  // Edit in CSS
```

**Canvas Size:**
```javascript
<canvas id="gameCanvas" width="600" height="400"></canvas>
```

## Performance

- **Frame Rate:** ~60 FPS (using `requestAnimationFrame`)
- **Rendering:** Hardware accelerated canvas
- **Optimization:** Minimal calculations per frame

## Browser Compatibility

**Supported:**
- Chrome 4+
- Firefox 3.6+
- Safari 3.1+
- Edge (all versions)
- Mobile browsers with touch support

**Requirements:**
- HTML5 Canvas support
- JavaScript enabled

## Known Limitations

1. **No Scoring System** - Game doesn't track points
2. **No Game Over** - Game runs indefinitely
3. **No Pause/Restart** - Must refresh page to restart
4. **Fixed Difficulty** - AI speed is constant
5. **No Sound Effects** - Silent gameplay
6. **No Multiplayer** - Single player only

## Possible Enhancements

1. Add score tracking display
2. Implement win/lose conditions
3. Add pause functionality
4. Include sound effects
5. Add difficulty levels
6. Implement two-player mode
7. Add ball speed increase over time
8. Include particle effects
9. Add menu system
10. Save high scores

## Accessibility

**Current Features:**
- Keyboard controls for desktop
- Touch controls for mobile

**Recommended Additions:**
- Screen reader support
- High contrast mode
- Keyboard shortcut info
- Pause functionality

## File Dependencies

**None** - This is a standalone HTML file with embedded CSS and JavaScript.

## Code Quality

- Clean, readable code
- Well-commented sections
- Modular function structure
- No external dependencies
- Vanilla JavaScript implementation
