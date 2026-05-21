# Network Access Setup Guide

This guide explains how to access your business cards from any network (not just local WiFi).

## Option 1: Local Network (Recommended for most users)

Your business cards are accessible from any device on the same network as your computer.

### Setup:
1. Start the desktop app (`launch.bat`)
2. Create a card and copy the mobile URL shown in the app
3. On another device (phone, tablet, etc.) connected to the same WiFi:
   - Open the URL in a browser
   - OR scan the QR code displayed in the desktop app

**Example URL:** `http://192.168.1.100:5000/card/card-abc123def`

---

## Option 2: Public Internet Access (Using ngrok - Free)

If you need to access your cards from the internet (not just local WiFi), use ngrok.

### Steps:

1. **Download ngrok** (free):
   - Visit https://ngrok.com/download
   - Download for Windows
   - Extract the `.exe` file

2. **Create ngrok account** (free):
   - Sign up at https://ngrok.com/signup
   - Get your auth token

3. **Configure ngrok**:
   ```
   ngrok config add-authtoken <YOUR_AUTH_TOKEN>
   ```

4. **Start ngrok in a new terminal**:
   ```
   ngrok http 5000
   ```
   This creates a public URL like: `https://abc123-456.ngrok.io`

5. **Use the public URL**:
   - Instead of `http://192.168.x.x:5000/card/...`
   - Use the ngrok URL: `https://abc123-456.ngrok.io/card/...`
   - Anyone with the URL can view your cards
   - Cards work from any network, anywhere in the world

### Important Notes:
- ngrok free tier has usage limits
- The URL changes each time you restart ngrok
- For production use, consider paid ngrok plans or alternatives like Cloudflare Tunnel

---

## Option 3: Port Forwarding (Advanced)

If your router supports port forwarding:

1. Log into your router
2. Forward external port 5000 to your computer's IP on port 5000
3. Get your public IP from https://whatismyipaddress.com/
4. Use: `http://<YOUR_PUBLIC_IP>:5000/card/card-xxx`

**Warning:** This exposes your computer to the internet. Only use if you're comfortable with port forwarding.

---

## Current Status

✅ Local Network: **ENABLED**
- Your web server listens on `0.0.0.0:5000`
- Accessible from any device on your WiFi network
- Images are stored on the server at `/uploads/`
- Cards are synced when you save them

✅ Image Handling: **ENABLED**
- Background images are uploaded to the web server
- Logo images are stored on the server
- Images display correctly when cards are scanned

---

## Troubleshooting

### "Card Not Found" on Mobile:

1. **Check both computers are on same WiFi:**
   - Desktop app and mobile device must be on same network
   - Public WiFi networks may have isolation enabled

2. **Verify the desktop app is running:**
   - Check: `curl http://localhost:5000/api/health`
   - Should see: `{"status":"ok"}`

3. **Check the IP address:**
   - The desktop app shows the correct IP in the URL
   - Verify it matches your computer's network IP

4. **Check logs:**
   - Run `VIEW_LOGS.bat` to see server logs
   - Look for `[HTML] Found card in desktop app`

### Images Not Loading:

1. **Check image upload:**
   - Look in `apps/web/public/uploads/` folder
   - Should have files named `logo-*.png` and `background-*.png`

2. **Verify web server access:**
   - Open `http://<ip>:5000/uploads/` in browser
   - Should list image files

3. **Check logs for upload errors:**
   - Run `VIEW_LOGS.bat`
   - Look for `[UPLOAD]` messages

---

## Network URLs Format

### Desktop App (Local Only):
- IP Detection: `http://localhost:5000/api/ip`
- Health Check: `http://localhost:5000/api/health`

### Mobile/Remote Access:
- View Card: `http://<your-ip>:5000/card/card-xxxxxxxx`
- QR Code in desktop app: Points to the correct URL
- Copy button: Gets the full shareable URL

---

## Security Notes

- ✅ Cards are served as simple HTML (no authentication)
- ✅ Your local database is never exposed
- ✅ Images are stored on the server (not in database)
- ⚠️ Anyone with the card URL can view it (they're public by design)
- ⚠️ If using public internet access (Option 2-3), keep URLs private

---

## Still Not Working?

1. **Restart everything:**
   ```
   REBUILD_DATABASE.bat
   launch.bat
   ```

2. **Check Windows Firewall:**
   - Allow "Node.js" or the port through Windows Firewall
   - Settings > Privacy & Security > Firewall > Allow apps through firewall

3. **Check logs:**
   - Run: `VIEW_LOGS.bat`
   - Look for `[API]` and `[HTML]` messages

4. **Test manually:**
   - Desktop terminal: `curl http://localhost:5000/api/health`
   - Mobile on WiFi: Try `http://192.168.1.100:5000/` (replace with your IP)

---

## Advanced: Custom Domain

For professional use, consider:
1. Buy a domain (godaddy.com, namecheap.com, etc.)
2. Use a service like Cloudflare for DNS
3. Set up a reverse proxy (nginx, Traefik, etc.)
4. Get SSL certificate (Let's Encrypt is free)

This is beyond the scope of this guide but very doable for production use.
