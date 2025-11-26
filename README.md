# Balloon Adventure - High Sky Escape

A balloon game built with React, TypeScript, PixiJS, and styled-components.

## UI Elements

- Score display with real-time updates
- Altitude progress bar with danger indication
- Start screen with instructions
- End game modals (Safe Landing / Balloon Popped)
- Styled with gradients and smooth transitions

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The game will be available at `http://localhost:5173`

## 🎯 How to Play

1. Click **"Start Adventure"** to begin
2. Watch your balloon move automatically
3. Monitor your score and altitude meter
4. The altitude bar turns red when entering the danger zone
5. Click **"Land Now"** to safely land and keep your points
6. If you wait too long, the balloon will pop at a random altitude!
7. Try to maximize your score while managing the risk

## 🎨 Game Elements

| Element      | Implementation                       | Notes                            |
| ------------ | ------------------------------------ | -------------------------------- |
| Balloon      | Circle + Rectangle (PixiJS Graphics) | Sine-wave wiggle for wind effect |
| Clouds       | Semi-transparent circles             | Parallax scrolling for depth     |
| Score        | Styled-component overlay             | Real-time updates                |
| Button       | Styled-component with gradients      | Hover and active states          |
| Altitude Bar | Progress bar with color transitions  | Green → Red in danger zone       |
