# Desktop Launcher Guide

## Quick Setup (2 Minutes)

You now have scripts to quickly launch your Digital Business Cards app!

### Option 1: Automatic Desktop Shortcut (Easiest)

1. Go to your `Card App` folder
2. Double-click: **`create-desktop-shortcut.bat`**
3. Click "Yes" if Windows asks for permission
4. A shortcut appears on your Desktop
5. Done! 🎉

Now you can:
- **Double-click the desktop shortcut** to launch the app
- Both servers (web + desktop) start automatically
- Runs in background terminal windows

---

## Option 2: Manual Desktop Shortcut (If Option 1 Doesn't Work)

### Step 1: Create Shortcut
1. Right-click on your Desktop
2. Click "New" → "Shortcut"
3. Paste this path:
   ```
   C:\Users\dylan\Documents\Card App\launch-app.bat
   ```
4. Click "Next"
5. Name it: `Digital Business Cards`
6. Click "Finish"

### Step 2: Customize Icon (Optional)
1. Right-click the new shortcut
2. Click "Properties"
3. Click "Change Icon"
4. Browse to: `C:\Users\dylan\Documents\Card App\apps\desktop\public\`
5. Select any `.ico` file (or skip if none)
6. Click "OK"

Now your desktop shortcut is ready!

---

## Option 3: Launch from File Explorer (No Shortcut)

If you don't want a desktop shortcut:

1. Navigate to: `C:\Users\dylan\Documents\Card App`
2. Double-click: `launch-app.bat`
3. App launches with both servers

---

## Understanding the Launch Process

When you launch the app, here's what happens:

```
Double-click shortcut
        ↓
launch-app.bat runs
        ↓
Checks Node.js is installed
        ↓
Installs dependencies if needed
        ↓
Opens Terminal 1: Web Server starts (port 5000)
        ↓
Opens Terminal 2: Desktop App launches
        ↓
You're ready to create cards!
```

---

## What Happens After Launch

You'll see **2 new terminal windows** open:

### Window 1 - Web Server Terminal
```
> npm run dev
Server running on port 5000
```
- **Don't close this!** The app needs it
- Shows server logs and activity
- Can leave open in background

### Window 2 - Desktop Application Terminal
```
> npm run dev
Electron app is starting...
```
- Desktop app window opens on top
- Terminal shows React/Electron logs
- Can minimize these windows

---

## First Time Launch

**First time you launch, it will:**
1. Check if Node.js is installed
2. Check if dependencies are installed
3. Install dependencies if needed (takes ~1-2 minutes)
4. Then starts both servers

**After first time, it launches instantly!**

---

## Troubleshooting

### "Node.js is not installed"
**Solution:**
1. Download Node.js: https://nodejs.org
2. Install it (default settings are fine)
3. Restart your computer
4. Try launching again

### "Cannot find 'apps' folder"
**Solution:**
Make sure `launch-app.bat` is in the main `Card App` folder, not in a subfolder.

### Batch file won't run
**Solution:**
1. Right-click `launch-app.bat`
2. Click "Run as administrator"

### Web server doesn't start
**Solution:**
1. Close any other programs using port 5000
2. Or modify port in `apps/web/.env`
3. Try launching again

### Desktop app won't launch
**Solution:**
1. Make sure `.env` files are configured
2. Check that web server started first
3. See TROUBLESHOOTING.md for more help

---

## Manual Launch (If Batch Script Fails)

If the batch file doesn't work, launch manually:

**Terminal 1:**
```bash
cd "C:\Users\dylan\Documents\Card App\apps\web"
npm run dev
```

**Terminal 2:**
```bash
cd "C:\Users\dylan\Documents\Card App\apps\desktop"
npm run dev
```

---

## Closing the App

To properly close everything:

1. Close the Desktop Application window (click X)
2. Close Terminal 1 (Web Server) - right-click tab, close
3. Close Terminal 2 (Electron) - right-click tab, close

Or just close all windows - it's safe!

---

## Advanced: Create a Better Launcher

For a more professional launcher with:
- Custom icon
- Auto-restart on crash
- Better error handling
- Windows GUI (no terminal windows)

See the "Advanced Launcher" section in DEPLOYMENT.md

---

## Tips

✅ Keep desktop shortcut in easy-to-find spot
✅ You can rename the shortcut (e.g., "Business Cards")
✅ You can move it to any folder
✅ You can make copies of the shortcut
✅ Terminal windows can stay open in background
✅ You can minimize terminal windows while app runs

---

## What's Next?

1. ✓ Created launcher scripts
2. ✓ Created desktop shortcut (optional)
3. → **Double-click shortcut to launch**
4. → Create your first business card
5. → Share QR codes with others
6. → Monitor scan counts

---

**Need help?** Check TROUBLESHOOTING.md or read SETUP.md

Happy card launching! 🚀
