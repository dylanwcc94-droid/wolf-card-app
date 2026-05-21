# Public Network Access Guide

Your cards are currently accessible only on your **local WiFi network** (192.168.0.27).

To make them accessible from **any WiFi network** (friends, office, other networks), you have options:

## Option 1: ngrok (Easiest - Temporary) ⭐ Recommended for Testing

**Free, instant public URL. Perfect for testing.**

### Setup:
1. Download ngrok: https://ngrok.com/download
2. Extract to `C:\ngrok`
3. Run: `PUBLIC_ACCESS_SETUP.bat`
4. Choose option 1 (ngrok)
5. ngrok starts and shows you a public URL like: `https://xxxx-xxx-xxx.ngrok.io`

### How it works:
- ngrok creates a tunnel from your local computer to the internet
- Your cards accessible at: `https://xxxx-xxx-xxx.ngrok.io/card/card-313a8868`
- QR codes automatically use the ngrok URL
- Free tier lasts 8 hours, then you reconnect

### Limitations:
- URL changes every time you restart ngrok
- Only free for 8 hours at a time
- Limited bandwidth on free tier

---

## Option 2: Port Forwarding (Free - Permanent) 🔓 Warning: Network Exposed

**Free, but exposes your computer to the internet.**

### Setup:
1. Find your public IP: https://whatismyipaddress.com/
2. Log in to your router (192.168.0.1 or 192.168.1.1)
3. Find "Port Forwarding" settings
4. Forward External Port 5000 → Internal IP 192.168.0.27 : Port 5000
5. Run: `PUBLIC_ACCESS_SETUP.bat` → Option 2
6. Enter your public IP

### How it works:
- Anyone can access your cards at: `http://YOUR.PUBLIC.IP:5000/card/...`
- Works as long as your computer is on and running the app
- IP address is permanent (doesn't change)

### Limitations:
- Your computer is directly exposed to the internet
- Requires firewall rules
- Not recommended for security
- ISP may block port 5000

---

## Option 3: Vercel Deployment (Best - Professional) ✅ Recommended for Production

**Free, secure, professional deployment. Cards always available.**

### Setup:
1. Install Vercel CLI: `npm install -g vercel`
2. Run from project directory: `vercel`
3. Follow prompts (free tier is fine)
4. Vercel gives you a permanent public URL
5. Update QR codes with that URL

### How it works:
- Your card server runs on Vercel's servers
- Always online, globally fast access
- Professional URL: `https://your-app.vercel.app`
- Free tier includes everything you need

### Advantages:
- ✅ Always online (24/7)
- ✅ Secure & professional
- ✅ Global CDN for fast loading
- ✅ Easy deployment
- ✅ Automatic HTTPS
- ✅ No port forwarding needed

### See: `DEPLOYMENT.md` for full Vercel setup instructions

---

## Quick Comparison

| Feature | ngrok | Port Forward | Vercel |
|---------|-------|--------------|--------|
| **Cost** | Free | Free | Free |
| **Setup Time** | 2 min | 10 min | 5 min |
| **URL Type** | Temporary | Permanent | Permanent |
| **Security** | Safe | ⚠️ Exposed | Secure |
| **Always Online** | 8 hours | While computer on | Yes |
| **Speed** | Good | Good | Fast (CDN) |
| **Best For** | Testing | Local sharing | Production |

---

## Testing with Different Networks

Once your cards are public:

### Test 1: Different WiFi
1. Connect phone to different WiFi (friend's network, hotspot, etc.)
2. Scan QR code
3. Card should load in 2-5 seconds

### Test 2: Mobile Data
1. Turn off WiFi on phone
2. Use mobile data (LTE/5G)
3. Scan QR code
4. Card should load

### Test 3: Other Devices
1. Share public URL with friend
2. They scan from any network
3. Card loads

---

## Recommended Setup

**For daily use:**
1. Use ngrok for testing (free, 8 hours)
2. Switch to Vercel deployment for production (always online)

**Steps:**
1. Run: `PUBLIC_ACCESS_SETUP.bat`
2. Choose option 1 (ngrok) for now
3. Test QR codes with other networks
4. When ready for production, deploy to Vercel (option 3)

---

## Important Notes

⚠️ **Keep Desktop App Running**
- App must be running for cards to load
- Close app = cards stop working
- (Except with Vercel - that runs on Vercel's servers)

✅ **QR Codes Update Automatically**
- When you save a card with ngrok running, QR codes use the ngrok URL
- When you deploy to Vercel, QR codes use the Vercel URL
- All previous QR codes still work (they redirect through your server)

🔒 **Security**
- ngrok: Safe (you control the tunnel)
- Port Forward: Use firewall (exposes your computer)
- Vercel: Most secure (no direct access to your computer)

---

## Troubleshooting

### "ngrok command not found"
- Download from: https://ngrok.com/download
- Extract to: C:\ngrok
- Restart terminal

### "Cannot access public URL"
- Is your desktop app still running?
- Check `VIEW_LOGS.bat` for errors
- ngrok tunnel may have expired (restart ngrok)

### "QR code still uses local IP"
- Save the card again (triggers QR code regeneration)
- Clear browser cache on phone
- Wait 30 seconds for update

### "Different networks still can't reach"
- Port forwarding: Check router settings
- ngrok: Verify ngrok window shows "online"
- Vercel: Check if deployment succeeded

---

## Next Steps

1. Run: `PUBLIC_ACCESS_SETUP.bat`
2. Choose your option (ngrok recommended for testing)
3. Test with a phone on a different network
4. Share with friends/colleagues!

For detailed Vercel deployment: See `DEPLOYMENT.md`
