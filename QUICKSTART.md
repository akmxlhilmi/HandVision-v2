# QuickStart Guide

## 30-Second Setup

```bash
# 1. Navigate to project
cd handvision-v2

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open browser to http://localhost:3000
# 5. Allow camera access when prompted
# 6. Show your hand - finger count appears in real-time!
```

## That's it! 🎉

### What You'll See

- Live camera feed with hand landmarks overlaid
- Large number (0-5) showing finger count
- Matching emoji
- Status indicator showing model is loaded

### First Time Setup Notes

- **First run**: Model downloads ~10MB (one-time, then cached)
- **Camera permission**: Browser will ask - click "Allow"
- **Internet required**: For first-time model download only
- **Subsequent runs**: Works offline with cached model

### Common Commands

```bash
# Development server (auto-reload)
npm run dev

# Production build
npm run build

# Preview production build
npm preview
```

### Tips for Best Results

✅ Good lighting (indirect is best)
✅ Show full hand to camera
✅ Hold hand 12-24 inches away
✅ Clear background helps
✅ Keep hand steady

❌ Avoid low light
❌ Don't hide fingers
❌ Too close or too far
❌ Complex backgrounds
❌ Fast hand movement

### What's Running

- **Frontend**: React app with Tailwind CSS
- **Hand Detection**: MediaPipe Hands (offline, local processing)
- **No Backend**: Everything happens in your browser
- **No Cloud**: Zero external API calls

---

**Next Step**: Run `npm install && npm start` and enjoy! 👋
