# HandVision Project Structure & Setup Guide

## Complete File Manifest

```
handvision-v2/
├── package.json               # npm dependencies and scripts
├── vite.config.js             # Vite build configuration (port 3000, auto-open)
├── tailwind.config.js         # Tailwind CSS configuration
├── postcss.config.js          # PostCSS plugins for Tailwind
├── index.html                 # HTML entry point
├── start.bat                  # Windows one-click launcher
├── .gitignore                 # Git ignore rules
├── README.md                  # Full project documentation
│
└── src/
    ├── main.jsx               # React app entry point
    ├── App.jsx                # Main application component
    ├── index.css              # Global styles with Tailwind
    │
    ├── components/
    │   ├── Camera.jsx         # Webcam feed component with overlay
    │   ├── FingerDisplay.jsx  # Finger count display component
    │   └── Usage.jsx          # CPU / RAM / GPU usage panel
    │
    ├── hooks/
    │   └── useHandDetection.js # Hand detection hook with MediaPipe
    │
    └── utils/
        ├── fingerCounter.js   # Finger counting algorithm
        └── drawingUtils.js    # Canvas drawing utilities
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
The app opens at `http://localhost:3000`

On Windows, `start.bat` does all of the above: it installs Node.js (via winget) if missing, runs `npm install` when `node_modules` is absent, then starts the dev server.

### 3. Build for Production
```bash
npm run build
```
Output goes to `dist/` folder

## What Each File Does

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies: React, react-webcam, @mediapipe/tasks-vision, Vite, Tailwind |
| `vite.config.js` | Vite build config with React plugin and dev server settings |
| `tailwind.config.js` | Tailwind CSS theme customization |
| `postcss.config.js` | PostCSS pipeline for Tailwind processing |

### Core Application

| File | Purpose | Key Exports |
|------|---------|-------------|
| `index.html` | HTML shell with div#root for React mounting | N/A |
| `src/main.jsx` | React app bootstrap, mounts App to DOM | N/A |
| `src/App.jsx` | Main component, holds settings state (hand count, device, frame limit), layout | `App` component |
| `src/index.css` | Global styles, Tailwind directives, body background | N/A |

### Components

| File | Purpose | Props | State |
|------|---------|-------|-------|
| `src/components/Camera.jsx` | Webcam feed with hand landmark overlay | `onFingerCount`, `onCameraStart`, `onCameraError`, `onPerf`, `maxHands`, `fpsLimit`, `device` | `cameraReady`, `loadError` |
| `src/components/FingerDisplay.jsx` | Large visual display of finger count | `fingerCount`, `maxHands` | None (pure display) |
| `src/components/Usage.jsx` | CPU load, JS heap and GPU name | `perf` | GPU name, JS heap size |

### Hooks

| File | Purpose | Returns |
|------|---------|---------|
| `src/hooks/useHandDetection.js` | Loads the MediaPipe HandLandmarker model, runs detection per frame | `{ fingerCount, isModelLoaded, activeDevice, perf, overlayRef }` |

Arguments: `useHandDetection(videoRef, maxHands = 1, fpsLimit = 0, device = 'GPU')`

### Utilities

| File | Purpose | Key Functions |
|------|---------|---------------|
| `src/utils/fingerCounter.js` | Finger counting algorithm | `countFingers(landmarks, handedness)`, `getHandOrientation(landmarks)` |
| `src/utils/drawingUtils.js` | Canvas rendering | `drawHand(ctx, landmarks, width, height)`, `clearCanvas(ctx, width, height)` |

## Dependencies Explained

```json
{
  "@mediapipe/tasks-vision": "1.4.0",  // HandLandmarker model API and WASM loader
  "react": "^18.2.0",                   // UI framework
  "react-dom": "^18.2.0",               // React rendering
  "react-webcam": "^7.1.1",             // Webcam access wrapper
  "vite": "^4.4.5",                     // Build tool
  "@vitejs/plugin-react": "^4.0.3",     // Vite React support
  "tailwindcss": "^3.3.3",              // CSS utility framework
  "postcss": "^8.4.27",                 // CSS transformation
  "autoprefixer": "^10.2.14"            // Browser prefixing
}
```

The WASM runtime and the model file are loaded at runtime from CDNs:

- WASM: `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.4.0/wasm`
- Model: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`

## How It Works

### Data Flow

```
Camera (Webcam)
  ↓
useHandDetection Hook
  ├→ Loads MediaPipe HandLandmarker model
  ├→ Processes video frames (per animation frame, or capped by fpsLimit)
  └→ Extracts 21 hand landmarks per hand
      ↓
  fingerCounter.countFingers()
      ├→ Analyzes each finger position
      └→ Returns count (0-5) per hand, summed across hands
          ↓
  App (fingerCount state)
      ├→ FingerDisplay Component  → renders large number + finger bars
      └→ Usage Component          → renders CPU load from perf
```

### Hand Detection Algorithm

1. **Model**: MediaPipe HandLandmarker detects hands and generates 21 3D landmarks each
2. **Normalization**: Coordinates normalized to 0-1 range (width/height)
3. **Finger Analysis**: Each finger analyzed independently
   - **Thumb**: Checked for outward extension (handedness-aware)
   - **Fingers**: TIP must be higher than PIP, PIP near MCP
4. **Count**: Total of extended fingers across all detected hands

### MediaPipe Model Details

- **Running mode**: `VIDEO`
- **Delegate**: GPU or CPU, chosen in the UI; falls back to CPU if GPU is unavailable
- **Number of hands**: 1 or 2, chosen in the UI
- **Frame limit**: unlimited (default), or 15 / 30 / 60 detections per second

## Performance Notes

- Detection runs once per animation frame unless a frame limit is set
- Finger count updates are throttled to at most 10 times per second
- Usage figures are averaged over a rolling 1 second window, refreshed 4 times per second
- Canvas overlay synchronized with webcam feed

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Any browser with:
  - WebRTC (getUserMedia)
  - Canvas 2D
  - ES6+ JavaScript

Camera access requires `localhost` or HTTPS.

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

In `src/hooks/useHandDetection.js`, the model options are set when the landmarker is created:

```javascript
HandLandmarker.createFromOptions(files, {
  baseOptions: { modelAssetPath: MODEL_URL, delegate },  // delegate: 'GPU' or 'CPU'
  runningMode: 'VIDEO',
  numHands: settingsRef.current.maxHands,                // 1 or 2
})
```

`WASM_URL` and `MODEL_URL` at the top of the same file point at the runtime and model. The version in `WASM_URL` must match `@mediapipe/tasks-vision` in `package.json`.

In `src/utils/fingerCounter.js`, the finger thresholds can be adjusted.

## Deployment

### Static Hosting (Netlify, Vercel, GitHub Pages)
```bash
npm run build
# Upload dist/ folder
```

Hosting must serve over HTTPS for camera access.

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
