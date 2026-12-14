# QuickStart Guide

## 30-Second Setup

**Windows** - double-click `start.bat`. It installs Node.js (via winget) if missing, runs `npm install` on first run, then opens the app.

**Any platform**

```bash
# 1. Navigate to project
cd handvision-v2

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Browser opens http://localhost:3000
# 5. Allow camera access when prompted
# 6. Show your hand - finger count appears in real-time!
```

### What You'll See

- Live camera feed with hand landmarks overlaid
- Large number showing the finger count (0-5 with one hand, 0-10 with two)
- A bar of one segment per possible finger, lit as fingers are counted
- Status line showing model loading, camera state, and whether the model runs on GPU or CPU
- Settings to switch between 1 and 2 hands, GPU and CPU, and a frame limit
- Usage panel with detection load, JS heap (Chrome/Edge only) and GPU name

### First Time Setup Notes

- **First run**: The WASM runtime and model are downloaded once and cached by the browser
- **Camera permission**: Browser will ask - click "Allow"
- **Internet required**: For the first-time download

### Common Commands

```bash
# Development server (auto-reload)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

### Tips for Best Results

- Good lighting (indirect is best)
- Show the full hand to the camera
- Hold hand 12-24 inches away
- Clear background helps
- Keep hand steady

Avoid low light, hidden fingers, sitting too close or too far, complex backgrounds, and fast hand movement.

### What's Running

- **Frontend**: React app with Tailwind CSS
- **Hand Detection**: MediaPipe HandLandmarker (local processing in your browser)
- **No Backend**: Everything happens in your browser
- **No Cloud**: Zero external API calls

---

**Next Step**: Run `npm install && npm start` and enjoy!
