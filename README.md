# HandVision - Finger Counter

Real-time hand gesture recognition using MediaPipe HandLandmarker, running entirely in your browser with zero cloud dependencies.

## Quick Start

**Windows** - double-click `start.bat`. It installs Node.js (via winget) if missing, runs `npm install` on first run, then opens the app.

**Any platform**

```bash
npm install
npm start
```

The app opens at `http://localhost:3000`. Allow camera access when prompted.

## Features

- **Fully offline** - No cloud API calls, all processing happens in your browser
- **1 or 2 hands** - Toggle between tracking one hand or two; counts are summed
- **5-finger detection** - Counts from 0 fingers (fist) to 5 fingers (open palm) per hand
- **GPU or CPU** - Choose where the model runs; falls back to CPU automatically if GPU is unavailable
- **Frame limit** - Cap detections at 15, 30, 60 fps, or leave unlimited
- **Live usage panel** - Detection load (ms/frame, fps), JS heap (Chrome/Edge only) and GPU name
- **Robust hand detection** - Handles different hand orientations and lighting conditions
- **No backend required** - Pure frontend application

## How to Use

1. Start the app and allow camera access
2. Show your hand to the camera, well-lit and fully visible
3. Raise 0-5 fingers to see the count update in real-time - a fist shows "0", an open palm shows "5"
4. Use the panel on the right to switch hand count, GPU/CPU and frame limit

## Technology Stack

- **Frontend**: React 18 + Tailwind CSS
- **Build tool**: Vite
- **WebCam**: react-webcam
- **Hand Detection**: MediaPipe `@mediapipe/tasks-vision` (`HandLandmarker`)
- **Drawing**: Canvas 2D for hand landmarks

## Project Structure

```
handvision-v2/
├── index.html                 # HTML entry point
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite config (port 3000, auto-open)
├── tailwind.config.js         # Tailwind theme
├── postcss.config.js          # PostCSS plugins for Tailwind
├── start.bat                  # Windows one-click launcher
└── src/
    ├── main.jsx               # React entry point
    ├── App.jsx                # Layout, settings state (hands, device, frame limit)
    ├── index.css              # Tailwind CSS styles
    ├── components/
    │   ├── Camera.jsx         # Webcam feed, overlay canvas, detection loop wiring
    │   ├── FingerDisplay.jsx  # Visual finger count display
    │   └── Usage.jsx          # CPU load / RAM / GPU usage panel
    ├── hooks/
    │   └── useHandDetection.js # Loads the model, runs detection, reports count and perf
    └── utils/
        ├── fingerCounter.js   # Finger counting algorithm
        └── drawingUtils.js    # Canvas drawing utilities
```

## Model Loading

The WASM runtime and model are fetched once from CDNs and cached by the browser:

- **WASM runtime**: `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.4.0/wasm` (version pinned to `package.json`)
- **Model**: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`
- **First load**: needs an internet connection to download and cache them
- **Subsequent loads**: served from browser cache

## Scripts

| Command           | Purpose                          |
| ----------------- | -------------------------------- |
| `npm start`       | Start the Vite dev server        |
| `npm run dev`     | Same as `npm start`              |
| `npm run build`   | Production build into `dist/`    |
| `npm run preview` | Preview the production build     |

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Camera access requires `localhost` or HTTPS.

## Notes

### Performance
- Detection runs per animation frame unless a frame limit is set
- The finger count updates at most 10 times per second
- Usage numbers are averaged over a rolling 1 second window

### Privacy
- No video/audio data is sent to external servers
- All hand processing happens locally in your browser

### Troubleshooting

**Camera not working:**
- Check browser permissions
- Try a different browser
- Ensure camera is not used by another application

**Model not loading:**
- Check internet connection for first-time load
- Try refreshing the page
- Clear browser cache if needed

**Hand detection unreliable:**
- Ensure good lighting
- Keep camera lens clean
- Position hand at comfortable distance

## License

This project is provided as-is with no warranty. Feel free to modify and extend for your own projects.
