# FPS Aim Trainer

A browser-based FPS aim trainer game built with HTML5 Canvas and vanilla JavaScript. Test and improve your aim, reaction time, and accuracy with customizable difficulty levels.

## Features

- **Precision Crosshair**: Center-screen crosshair with smooth tracking
- **Dynamic Target Spawning**: Randomly positioned targets with varying sizes
- **Real-time Scoring**: Score calculation based on accuracy and reaction time
- **Difficulty Levels**: Easy, Medium, and Hard modes
- **Performance Tracking**: Accuracy percentage and reaction time measurement
- **Responsive Design**: Works on desktop and mobile devices

## How to Play

1. **Start**: Click "Start Game" to begin
2. **Aim**: Move mouse to position crosshair over targets
3. **Shoot**: Left-click to hit targets
4. **Score**: Earn points for hits, track accuracy and reaction time
5. **Pause**: Press ESC or click Pause button to pause/resume

## Controls

- **Mouse**: Aim crosshair
- **Left Click**: Shoot targets
- **ESC**: Pause/resume game
- **Space**: Resume from pause screen

## Difficulty Levels

| Difficulty | Target Size | Spawn Rate | Max Targets |
|------------|-------------|------------|-------------|
| **Easy**   | Large       | Slow       | 3           |
| **Medium** | Medium      | Medium     | 4           |
| **Hard**   | Small       | Fast       | 5           |

## Setup

1. Open `index.html` in a modern web browser
2. No additional setup required - runs entirely in the browser

## File Structure

```
fps-aim-trainer/
├── index.html    # Main game file
├── styles.css    # Game styling
├── game.js       # Game logic
└── logo.png      # Game icon
```

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## License

MIT License

## Technical Implementation

### Architecture
- **Vanilla JavaScript**: No external dependencies for core functionality
- **HTML5 Canvas**: Hardware-accelerated 2D rendering
- **CSS3 Animations**: Smooth UI transitions and effects
- **Modular Design**: Clean class-based architecture for maintainability

### Game Engine Features
- **Collision Detection**: Precise pixel-perfect target detection
- **Game State Management**: Robust state handling (menu, playing, paused, game over)
- **Performance Optimization**: Efficient rendering loop with requestAnimationFrame
- **Memory Management**: Proper cleanup of game objects and timers

## Setup and Installation

### Prerequisites
- Modern web browser with HTML5 Canvas support
- Local web server (optional, for optimal performance)

### Quick Start

1. **Download the game files**:
   ```bash
   git clone <repository-url>
   cd fps-aim-trainer
   ```

2. **Run locally**:
   - **Option A**: Open `index.html` directly in your browser
   - **Option B**: Use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve .
     
     # Using PHP
     php -S localhost:8000
     ```

3. **Open in browser**:
   - Navigate to `http://localhost:8000` (if using local server)
   - Or open `index.html` directly

### File Structure
```
fps-aim-trainer/
├── index.html          # Main HTML file
├── styles.css          # Styling and animations
├── game.js             # Core game logic
```

## Game Configuration

### Difficulty Settings

| Difficulty | Target Size | Spawn Rate | Lifespan | Max Targets |
|------------|-------------|------------|----------|-------------|
| **Easy**   | 60-80px     | 1.5s       | 3.0s     | 3           |
| **Medium** | 40-60px     | 1.2s       | 2.5s     | 4           |
| **Hard**   | 25-40px     | 0.8s       | 1.8s     | 5           |

### Scoring System
- **Base Score**: 100 points per hit
- **Time Bonus**: Up to 100 points based on reaction speed
- **Size Bonus**: Up to 75 points for smaller targets
- **Miss Penalty**: No points deducted, but affects accuracy

## Customization

### Modifying Game Settings

Edit the `difficultySettings` object in `game.js`:

```javascript
this.difficultySettings = {
    1: { // Easy
        targetSize: { min: 60, max: 80 },
        spawnRate: 1500,
        targetLifespan: 3000,
        maxTargets: 3
    },
    // ... more difficulty levels
};
```

### Adding New Features

The modular architecture makes it easy to extend:

1. **New target types**: Modify the `spawnTarget()` method
2. **Different game modes**: Add new game states and logic
3. **Power-ups**: Extend the target object with special properties
4. **Sound effects**: Add Web Audio API integration
5. **Multiplayer**: Implement WebSocket connections

### Styling Customization

Modify `styles.css` to change:
- Color schemes and themes
- Animation timings and effects
- UI layout and typography
- Responsive breakpoints

## API Reference

### AimTrainer Class

#### Properties
- `gameState`: Current game state ('menu', 'playing', 'paused', 'gameOver')
- `score`: Current player score
- `hits`: Number of successful target hits
- `shots`: Total number of shots fired
- `accuracy`: Calculated accuracy percentage
- `targets`: Array of active target objects

#### Methods
- `startGame()`: Initialize and start a new game
- `pauseGame()`: Pause the current game
- `resumeGame()`: Resume a paused game
- `endGame()`: End the game and show statistics
- `spawnTarget()`: Create a new target at random position
- `handleCanvasClick(event)`: Process click events for target detection

#### Events
- Game state changes
- Score updates
- Target hits/misses
- Timer updates

**Happy Training!**

Improve your aim, track your progress, and dominate your favorite FPS games with consistent practice using this aim trainer.