# Using NFC Cards with Digital Business Cards

## Overview

You can write your business card URL to NFC cards so people can scan them with their phones to view your card.

## Key Points

### ✅ IP Address Required

The app now automatically detects your computer's **IP address** and displays it in the app:

- **Desktop/Testing:** `localhost:5000/card/card-xxxxx`
- **Mobile/NFC:** `192.168.x.x:5000/card/card-xxxxx` (your actual computer IP)

### 📱 How It Works

1. **Create a card** in the app
2. **Copy the mobile URL** shown under the card name
   - Format: `http://192.168.x.x:5000/card/card-xxxxx`
3. **Write URL to NFC card** using your phone's NFC writer app
4. **Share the card** - anyone can scan it with their phone!

---

## Step-by-Step Guide

### Step 1: Find Your Card's URL

When you create or view a card:

```
Your Card Name
Manager, Company Inc.

📱 Mobile/NFC:
192.168.1.100:5000/card/card-abc12345  [Copy]
```

The IP address (e.g., `192.168.1.100`) is **your computer's local network address**.

### Step 2: Copy the Full URL

1. Click **[Copy]** button next to the URL
2. Or manually note: `http://192.168.1.100:5000/card/card-abc12345`

### Step 3: Write to NFC Card

#### Option A: Using Your iPhone
1. Get an **NFC-capable iPhone** (XS and newer)
2. Download an NFC writer app like **TagWriter by NXP**
3. Tap **Write** and select **URL**
4. Paste the card URL
5. Tap your NFC card to write

#### Option B: Using Android
1. Download an NFC writer app:
   - **TagWriter by NXP** (recommended)
   - **Trigger** 
   - **NFC Tools**
2. Select **Write NFC**
3. Choose **URL** type
4. Paste your card URL
5. Tap your NFC card to write

#### Option C: Pre-made NFC Cards
- Order NTAG 215 cards with your URL pre-written
- Services: NFC.cards, Tagstand, etc.

### Step 4: Test the Card

1. **Pick up your phone**
2. **Scan the NFC card** (hold near top back)
3. **Your business card opens** in the browser! ✅

---

## Important Information

### ⚠️ Your Computer Must Be Running

The app's web server only runs when:
- Your computer is turned on
- `launch.bat` is running (starts both servers)
- The network connection is active

**For 24/7 availability**, see "Permanent URL" section below.

### 🌐 Network Limitations

**Local Network Only:**
- URLs work on your local WiFi network
- Won't work outside your home/office WiFi
- Won't work on mobile data

**Example:**
- ✅ Works: Someone on your WiFi scans the card
- ❌ Doesn't work: Someone outside tries to scan the card

---

## Getting Your IP Address

### How to Find Your Computer's IP

#### Method 1: App Display
- The app shows it automatically
- Look for **"192.168.x.x"** format

#### Method 2: Command Prompt
```bash
ipconfig
```
Look for **IPv4 Address** under your WiFi connection.

#### Method 3: Windows Settings
1. Settings → Network & Internet
2. WiFi → Your Network → Properties
3. IPv4 address shown

### IP Address Format

Local IP addresses look like:
- `192.168.1.x`
- `192.168.0.x`
- `10.0.0.x`
- `172.16.x.x`

**Not real IP addresses**
- `localhost`
- `127.0.0.1`
- These only work on your computer

---

## Permanent Solution: Deploy to Web

### Why Deploy?

If you want **24/7 availability** and **work anywhere** (not just local network):

1. Deploy to **Vercel** (free, cloud hosting)
2. Get permanent URL: `https://yourapp.vercel.app`
3. Works anywhere, anytime
4. No need for computer to be running

### How to Deploy

1. Follow: [DEPLOYMENT.md](DEPLOYMENT.md)
2. Get your Vercel URL
3. Write that URL to NFC cards
4. ✅ Works everywhere permanently!

---

## Troubleshooting

### "NFC Card won't open the URL"

**Problem:** Person scans card but nothing happens
- ✅ Make sure your **WiFi network name** is in card URL check
- ✅ Person must be on **same WiFi** as your computer
- ✅ Your computer must be **running and connected**

### "Card opens but shows error"

**Problem:** URL works on your phone but not others
- ✅ Check your **IP address** is correct
- ✅ Restart the app if IP changed
- ✅ Check WiFi is active

### "IP address keeps changing"

**Problem:** IP changes every time you restart
- This is normal for home WiFi
- Either:
  - Set **static IP** in router settings
  - Or deploy to Vercel (permanent URL)

### "Works on WiFi but not mobile data"

**This is expected!**
- Local IPs only work on local network
- Mobile data can't access home WiFi
- Deploy to Vercel for mobile data access

---

## NFC Card Types

### Recommended Cards

**NTAG 215** (most common, cheapest)
- ~180 bytes usable
- Price: $0.20-0.50 each
- Perfect for storing URLs

**NTAG 216** (more storage)
- ~500 bytes usable
- Price: $0.30-0.70 each
- Good if you want to add more data later

**Stickers/Key Fobs**
- Available in same formats
- More convenient to carry
- Same price range

### Where to Buy

- **AliExpress**: Cheapest ($0.10-0.20/card)
- **Amazon**: Fast shipping ($0.30-0.50/card)
- **Local electronics stores**: More expensive

### Bulk Orders

If ordering cards, consider:
- 100x NTAG 215 cards: ~$15-20
- 100x branded stickers: ~$30-50
- Pre-writing service: ~$0.10/card extra

---

## Advanced Usage

### Multiple Cards on One Device

If you have several NFC cards:
1. Each card can have a different URL
2. Each URL points to a different business card
3. Switch between them in the app
4. Update card info anytime (card doesn't change)

### Batch Writing

To write multiple NFC cards:

1. **Setup:**
   - Get NFC writer app on your phone
   - Have all blank NFC cards ready

2. **Write Process:**
   - Open card 1 in the app
   - Copy the URL
   - Open NFC app
   - Write to card 1
   - Repeat for each card

3. **Label Cards:**
   - Print labels with names: "John Doe"
   - Stick on each NFC card
   - Organize in a holder

---

## Best Practices

### ✅ DO

- ✅ Test the URL on your phone first
- ✅ Write clear labels on NFC cards
- ✅ Keep your phone near when people scan
- ✅ Update card info in app if details change
- ✅ Deploy to Vercel for professional use
- ✅ Share the card by scanning, not typing URL

### ❌ DON'T

- ❌ Don't give out cards when computer is off
- ❌ Don't use localhost URLs (won't work on phones)
- ❌ Don't expect mobile data to work (local network only)
- ❌ Don't write IP address directly - app does it!
- ❌ Don't type URLs if you can copy instead

---

## Support

### If Something Doesn't Work

1. Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
2. Make sure servers are running: `launch.bat`
3. Verify IP address is in the card URL
4. Test on a phone connected to same WiFi
5. If still broken, deploy to Vercel instead

---

## Summary

### Local Network Setup
1. Copy the mobile URL from the app ✓
2. Write to NFC card using phone ✓
3. Share with people on your WiFi ✓

### For Professional/Permanent Use
1. Deploy to Vercel ✓
2. Get permanent URL ✓
3. Write that URL to NFC cards ✓
4. Works everywhere, always ✓

---

**Happy networking! 📱✨**
