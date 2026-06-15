# HandVision Project Structure & Setup Guide

## Complete File Manifest

```
handvision-v2/
├── package.json                 # npm dependencies and scripts
├── vite.config.js              # Vite build configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS plugins for Tailwind
├── index.html                  # HTML entry point
├── .gitignore                  # Git ignore rules
├── README.md                   # Full project documentation
│
└── src/
    ├── main.jsx                # React app entry point
    ├── App.jsx                 # Main application component
    ├── index.css               # Global styles with Tailwind
    │
    ├── components/
    │   ├── Camera.jsx          # Webcam feed component with overlay
    │   └── FingerDisplay.jsx   # Finger count display component
    │
    ├── hooks/
    │   └── useHandDetection.js # Hand detection hook with MediaPipe
    │
    └── utils/
        ├── fingerCounter.js    # Finger counting algorithm
        └── drawingUtils.js     # Canvas drawing utilities
```

## Quick Start

### 1. Install Dependencies
```bash
cd handvision-v2
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The app will open at `http://localhost:3000`

### 3. Build for Production
```bash
npm run build
```
Output goes to `dist/` folder

## What Each File Does

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies: React, react-webcam, @mediapipe/hands, Vite, Tailwind |
| `vite.config.js` | Vite build config with React plugin and dev server settings |
| `tailwind.config.js` | Tailwind CSS theme customization |
| `postcss.config.js` | PostCSS pipeline for Tailwind processing |

### Core Application

| File | Purpose | Key Exports |
|------|---------|-------------|
| `index.html` | HTML shell with div#root for React mounting | N/A |
| `src/main.jsx` | React app bootstrap, mounts App to DOM | N/A |
| `src/App.jsx` | Main component, manages state, layout | `App` component |
| `src/index.css` | Global styles, Tailwind directives, body background | N/A |

### Components

| File | Purpose | Props | State |
|------|---------|-------|-------|
| `src/components/Camera.jsx` | Webcam feed with hand landmark overlay | `onFingerCount`, `onCameraStart`, `onCameraError` | `cameraReady`, `loadError` |
| `src/components/FingerDisplay.jsx` | Large visual display of finger count | `fingerCount` | None (pure display) |

### Hooks

| File | Purpose | Returns |
|------|---------|---------|
| `src/hooks/useHandDetection.js` | MediaPipe Hands integration, frame processing | `{ fingerCount, isModelLoaded, landmarks, handedness, overlayRef }` |

### Utilities

| File | Purpose | Key Functions |
|------|---------|---|
| `src/utils/fingerCounter.js` | Finger counting algorithm | `countFingers(landmarks, handedness)`, `getHandOrientation(landmarks)` |
| `src/utils/drawingUtils.js` | Canvas rendering | `drawHand(ctx, landmarks, width, height)`, `clearCanvas(ctx, width, height)` |

## Dependencies Explained

```json
{
  "@mediapipe/hands": "^0.4.1646424915",  // Hand detection model
  "react": "^18.2.0",                     // UI framework
  "react-dom": "^18.2.0",                 // React rendering
  "react-webcam": "^7.1.1",               // Webcam access wrapper
  "vite": "^4.4.5",                       // Build tool
  "@vitejs/plugin-react": "^4.0.3",       // Vite React support
  "tailwindcss": "^3.3.3",                // CSS utility framework
  "postcss": "^8.4.27",                   // CSS transformation
  "autoprefixer": "^10.4.14"              // Browser prefixing
}
```

## How It Works

### Data Flow

```
Camera (Webcam) 
  ↓
useHandDetection Hook
  ├→ Loads MediaPipe Hands model
  ├→ Processes video frames at ~30fps
  └→ Extracts 21 hand landmarks
      ↓
  fingerCounter.countFingers()
      ├→ Analyzes each finger position
      ├→ Compares to hand structure
      └→ Returns count (0-5)
          ↓
  FingerDisplay Component
      └→ Renders large number + emoji
```

### Hand Detection Algorithm

1. **Model**: MediaPipe Hands detects hand and generates 21 3D landmarks
2. **Normalization**: Coordinates normalized to 0-1 range (width/height)
3. **Finger Analysis**: Each finger analyzed independently
   - **Thumb**: Checked for outward extension (handedness-aware)
   - **Fingers**: TIP must be higher than PIP, PIP near MCP
4. **Count**: Total of extended fingers = finger count

### MediaPipe Model Details

- **Download Size**: ~10MB (cached by browser after first load)
- **Processing**: Real-time on CPU (GPU optional)
- **Confidence**: 50% detection + 50% tracking threshold
- **Max Hands**: Set to 1 (single hand focus)
- **Model Complexity**: 1 (balanced speed/accuracy)

## Performance Notes

- Runs at ~30fps on modern browsers
- ~100ms throttle on finger count updates to prevent jitter
- Canvas overlay synchronized with webcam feed
- Memory usage: ~50-100MB (model + buffers)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Any browser with:
  - WebRTC (getUserMedia)
  - Canvas 2D
  - ES6+ JavaScript

## Offline Usage

1. **First load**: Requires internet to download MediaPipe model
2. **Subsequent loads**: Uses browser cache (IndexedDB or HTTP cache)
3. **After cached**: Fully offline, no cloud calls

## Troubleshooting

### Camera not accessible
- Check browser permissions (Settings → Privacy)
- Another app may be using camera (close it)
- Try different browser
- Restart browser

### Model not loading
- Check internet connection (first load only)
- Clear browser cache: Settings → Clear browsing data
- Try incognito/private window
- Check CDN status: https://cdn.jsdelivr.net/

### Hand not detected
- Improve lighting (bright, indirect light preferred)
- Position hand 12-24 inches from camera
- Ensure full hand is visible
- Avoid complex backgrounds
- Clean camera lens

### Inaccurate finger count
- Keep hand steady
- Reduce hand-to-camera distance
- Improve lighting
- Avoid hand overlap with body

## Customization Options

In `src/hooks/useHandDetection.js`, adjust:
```javascript
hands.setOptions({
  maxNumHands: 1,              // Can increase to 2 for both hands
  modelComplexity: 1,          // 0 (lite) or 1 (full)
  minDetectionConfidence: 0.5, // 0-1, higher = more selective
  minTrackingConfidence: 0.5   // 0-1, higher = more stable
})
```

In `src/utils/fingerCounter.js`, adjust thresholds:
```javascript
const tipHigher = tip.y < pip.y              // Change threshold
const pipHigherOrLevel = pip.y <= mcp.y + 0.05  // Tolerance
```

## Deployment

### Static Hosting (Netlify, Vercel, GitHub Pages)
```bash
npm run build
# Upload dist/ folder
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
FROM nginx:alpine
COPY --from=0 /app/dist /usr/share/nginx/html
```

## Next Steps

1. Run `npm install` and `npm run dev`
2. Allow camera access when prompted
3. Show your hand to the camera
4. See finger count update in real-time

Enjoy! 🎉
