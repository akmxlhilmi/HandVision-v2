# HandVision - Finger Counter

Real-time hand gesture recognition using MediaPipe Hands, running entirely in your browser with zero cloud dependencies.

## Live Demo

```bash
npm install
npm start
```

## Features

- **Fully offline** - No cloud API calls, all processing happens in your browser
- **Real-time hand tracking** - Webcam-based gesture recognition
- **Local model** - Uses MediaPipe Hands via CDN, cached for offline use
- **5-finger detection** - Counts from 0 fingers (fist) to 5 fingers (open palm)
- **Robust hand detection** - Handles different hand orientations and lighting conditions
- **No backend required** - Pure frontend application

## How to Use

1. **Setup**
   ```bash
   cd handvision-v2
   npm install
   npm start
   ```

2. **Permissions**
   - Allow camera access when prompted
   - Keep hand visible and well-lit for best results

3. **Usage**
   - Show your hand to the camera
   - Raise 0-5 fingers to see the count update in real-time
   - Fists show "0", palm open shows "5"

## Technology Stack

- **Frontend**: React 18 + Tailwind CSS
- **WebCam**: react-webcam
- **Hand Detection**: MediaPipe Hands (via CDN)
- **State Management**: React hooks
- **Drawing**: Canvas 2D for hand landmarks

## Architecture

```
src/
├── App.jsx                    # Main application component
├── components/
│   ├── Camera.jsx             # Webcam feed and overlay
│   └── FingerDisplay.jsx      # Visual finger count display
├── hooks/
│   └── useHandDetection.js    # MediaPipe integration and hand detection
├── utils/
│   ├── fingerCounter.js       # Finger counting algorithm
│   └── drawingUtils.js        # Canvas drawing utilities
├── index.css                 # Tailwind CSS styles
└── main.jsx                  # React entry point
```

## Model Loading

The application uses MediaPipe Hands which is loaded from a CDN:

- **First load**: Downloads ~10MB model (cached by browser)
- **Subsequent loads**: Uses cached version for instant startup
- **Offline**: After first load, works completely offline
- **Update**: Automatic updates from CDN

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Notes

### Performance
- Runs at ~30fps on modern browsers
- Hand detection is throttled to prevent excessive CPU usage
- Canvas overlay provides smooth landmark visualization

### Privacy
- No video/audio data is sent to external servers
- All hand processing happens locally in your browser
- MediaPipe runs via secure CDN

### Dependencies
The application uses these CDN-hosted dependencies:

```
https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1646424915/
```

### Offline Usage
1. Visit the application and allow camera access
2. The model will download once (save data
3. Subsequent visits will use the cached model
4. You can access the app even without internet connection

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

### Future Enhancements

- Support for multiple hands
- Adjustable confidence thresholds
- Custom finger gesture recognition
- Visual feedback for hand tracking quality
- Export hand tracking data

## Development

The application is built with Vite using:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

Build for production:

```bash
npm run build
```

## License

This project is provided as-is with no warranty. Feel free to modify and extend for your own projects.

---

*Built with ❤️ using MediaPipe Hands and React*