# Testing Your Business Card on Mobile Phone

## Your Setup Info

- **Computer IP Address:** `192.168.0.27`
- **Web Server:** http://192.168.0.27:5000
- **Desktop API:** http://127.0.0.1:3001 (local only)

## Important: Before Scanning

1. **Both devices on same WiFi network** ✅
   - Your computer and phone must be connected to the same WiFi network
   - Not mobile data, not hotspot from another device

2. **Desktop app running** ✅
   - Make sure `launch.bat` is still running
   - You should see the desktop app window open
   - Check: Windows taskbar should show the app

## How to Test

### Method 1: Create a Card and Scan the QR Code

1. **On desktop app:**
   - Click "Create Card" or open existing card
   - Add name, email, phone
   - Optional: Add logo and background image
   - Click "Save Card"
   - A QR code will appear

2. **On your mobile phone:**
   - Open camera app or QR code scanner
   - Point at the QR code on desktop
   - Tap the link that appears
   - Card should load!

### Method 2: Manual URL Test

1. **Create a card on desktop**
   - Note the card's "Card URL" (like `card-abc123`)

2. **On your phone browser:**
   - Type this URL: `http://192.168.0.27:5000/card/card-abc123`
   - Replace `card-abc123` with your actual card URL
   - Card should load in 2-5 seconds

3. **Or visit home page:**
   - Go to: `http://192.168.0.27:5000`
   - See all cards and their URLs

## Expected Load Times

- **First load:** 3-5 seconds (images loading)
- **After that:** 1-2 seconds (browser cached)
- **With slow WiFi:** 5-10 seconds

## If It Still Says "Connection Refused"

### Check 1: Are you on the same WiFi?
```
On phone:
Settings → WiFi → Check network name
Compare with desktop WiFi network name - must match!
```

### Check 2: Is the IP address correct?
```
On phone browser, test: http://192.168.0.27:5000/health
Should see: {"status":"ok"}
```

### Check 3: Is the desktop app still running?
```
On desktop, check:
- Run: VIEW_LOGS.bat
- Look for [API] messages
- Should see recent activity
- If none, restart: launch.bat
```

### Check 4: Firewall blocking?
```
If desktop Windows Firewall is blocking:
Settings → Firewall → Allow Node.js
You may see a popup when you first scan
```

## Troubleshooting

### "localhost refused to connect"
- Your phone was using old URL
- Clear browser cache or restart browser
- Try scanning QR code again

### "Connection timed out"
- WiFi signal is weak
- Move closer to router
- Check if desktop app is responsive

### Page loads but no images/colors
- Log in to desktop app
- Edit card and save again
- This refreshes image URLs

### QR code not working
- Make sure card is saved
- QR code generated correctly
- Try the manual URL method instead

## View Your Card

Once working, you can:
- **Scan QR code** from any phone on your WiFi
- **Share link** by copying the URL
- **Test offline** by saving page in browser (if no external images)

## Keep It Running

To keep testing:
1. Leave `launch.bat` running in background
2. Can minimize the terminal windows
3. Don't close the windows
4. If you need to restart: `REBUILD_DATABASE.bat` then `launch.bat`

---

## Quick Reference: IP Address Changed

**Old URL (localhost - doesn't work on phone):**
```
http://localhost:5000/card/...
```

**New URL (works on your WiFi network):**
```
http://192.168.0.27:5000/card/...
```

QR codes generated now will use the new IP address automatically! ✅
