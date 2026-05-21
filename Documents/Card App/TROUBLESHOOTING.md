# Troubleshooting Guide

## Installation Issues

### 1. "npm: command not found"

**Problem:** Node.js is not installed or not in PATH

**Solution:**
1. Download Node.js from https://nodejs.org (LTS version)
2. Install with default settings
3. Restart VS Code
4. Try `npm --version` to verify

---

### 2. "npm WARN lifecycle warning"

**Problem:** Non-critical npm warnings

**Solution:**
Run the command anyway - it will usually work fine. If it fails:
```bash
npm cache clean --force
npm install
```

---

### 3. Missing node_modules folder

**Problem:** Dependencies not installed

**Solution:**
```bash
npm run install:all
```

---

## Desktop App Issues

### 1. "cannot find module 'electron'"

**Problem:** Dependencies not installed for desktop app

**Solution:**
```bash
cd apps/desktop
rm -r node_modules package-lock.json
npm install
```

---

### 2. Desktop app shows blank screen

**Problem:** Web server is not running

**Solution:**
1. Open a new terminal
2. Run: `cd apps/web && npm run dev`
3. Wait for "Server running on port 5000"
4. Go back to desktop app terminal

---

### 3. "EADDRINUSE: address already in use :::3000"

**Problem:** Port 3000 is already in use (React dev server)

**Solution:**
Option 1 - Kill the process:
```bash
# Windows PowerShell
Get-Process -ID (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process

# OR simply restart your computer
```

Option 2 - Use different port:
Edit `apps/desktop/package.json`, change port 3000 to 3001

---

### 4. QR Code displays but doesn't load card

**Problem:** REACT_APP_CARD_URL is incorrect

**Solution:**
1. Open `apps/desktop/.env`
2. Make sure it says: `REACT_APP_CARD_URL=http://localhost:5000`
3. (For production, use your Vercel URL)
4. Rebuild desktop app: `npm run build`

---

### 5. "Cannot save card" error

**Problem:** SQLite database issue or IPC communication error

**Solution:**
```bash
# Delete database and start fresh
rm -r ~/.config/Digital\ Business\ Cards/  # macOS/Linux
rmdir /s %APPDATA%\Digital Business Cards  # Windows
```

---

## Web Server Issues

### 1. "EADDRINUSE: address already in use :::5000"

**Problem:** Port 5000 already in use

**Solution:**
```bash
# Windows PowerShell - Kill port 5000
Get-Process -ID (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process

# Linux/Mac
sudo lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill
```

---

### 2. "Error: connect ENOTFOUND" from web server

**Problem:** Cannot connect to Supabase

**Reasons:**
- Supabase URL is incorrect
- Supabase key is incorrect
- Internet connection issue
- Supabase project is paused

**Solution:**
1. Verify `.env` file in `apps/web/`:
   ```
   SUPABASE_URL=https://xxxx.supabase.co  (not http://)
   SUPABASE_KEY=eyJxxx...  (starts with eyJ)
   ```
2. Test connection:
   ```bash
   curl https://xxxx.supabase.co/rest/v1/cards -H "apikey: your-key"
   ```

---

### 3. "Card not found" when viewing QR code

**Problem:** Card doesn't exist in Supabase

**Solution:**
1. Verify card was created in desktop app
2. Check Supabase dashboard:
   - Go to SQL Editor
   - Run: `SELECT * FROM cards LIMIT 5;`
3. If empty, cards are only in local SQLite
4. You may need to sync cards to Supabase

---

### 4. Scan count always shows 0

**Problem:** Scan table not incremented properly

**Solution:**
1. Check Supabase tables exist:
   ```sql
   SELECT table_name FROM information_schema.tables 
   WHERE table_schema = 'public';
   ```
2. Verify records in scans table:
   ```sql
   SELECT * FROM scans;
   ```
3. If empty, run first QR scan to initialize

---

### 5. Web server crashes with "Cannot find module"

**Problem:** Dependencies not installed

**Solution:**
```bash
cd apps/web
rm -r node_modules package-lock.json
npm install
npm run dev
```

---

## Database (Supabase) Issues

### 1. "Permission denied" error

**Problem:** API key lacks required permissions

**Solution:**
1. Use the "anon public" key (not service_role)
2. Verify tables exist with proper permissions
3. Check RLS policies aren't blocking access

---

### 2. Cards table doesn't exist

**Problem:** SQL setup wasn't completed

**Solution:**
1. Go to Supabase → SQL Editor
2. Paste entire SQL from SETUP.md
3. Run all statements
4. Refresh page and verify tables appear

---

### 3. "Connection too many connections"

**Problem:** Too many simultaneous database connections

**Solution:**
- Restart web server: Stop and restart `npm run dev`
- Check for connection leaks in code
- Upgrade to Supabase Pro plan

---

### 4. Can't find Supabase URL/Key

**Problem:** Not sure where API credentials are

**Solution:**
1. Go to supabase.com → Login
2. Select your project
3. Click "Settings" (bottom left)
4. Click "API" 
5. Under "Project API keys":
   - **Project URL** = SUPABASE_URL
   - **anon public** = SUPABASE_KEY

---

## QR Code Issues

### 1. QR code doesn't scan properly

**Problem:** QR code is malformed

**Solution:**
- Make sure URL in QR is correct
- Check QR code size (should be 256x256)
- Try in different lighting
- Use phone's native camera (not third-party apps)

---

### 2. QR code points to wrong URL

**Problem:** REACT_APP_CARD_URL is outdated

**Solution:**
1. Update `.env` in desktop app
2. Rebuild: `npm run build:desktop`
3. Share new QR codes

---

### 3. URL in QR is too long

**Problem:** Using full URL instead of short code

**Solution:**
QR code should point to:
```
http://localhost:5000/card/card-a1b2c3d4
```
NOT to the full Supabase URL

---

## Deployment Issues

### 1. Vercel deployment fails

**Problem:** Missing environment variables

**Solution:**
1. Go to Vercel dashboard → Project Settings
2. Add "Environment Variables":
   - SUPABASE_URL
   - SUPABASE_KEY
3. Redeploy

---

### 2. "Module not found: express"

**Problem:** Dependencies not installed on Vercel

**Solution:**
1. Make sure `apps/web/package.json` has all dependencies
2. Delete `package-lock.json`
3. Commit and push
4. Redeploy

---

### 3. Cards work locally but not on Vercel

**Problem:** Web server can't reach Supabase from Vercel

**Solution:**
1. Verify environment variables in Vercel
2. Test Supabase URL is accessible from anywhere
3. Check Supabase firewall/security rules
4. Review Vercel deployment logs

---

## Performance Issues

### 1. Desktop app runs slowly

**Problem:** Too many cards in list

**Solution:**
- SQLite is fast for < 10,000 records
- If slower, implement pagination
- Clear old unused cards

---

### 2. Web page takes long to load

**Problem:** Slow Supabase query or network

**Solution:**
1. Add database index:
   ```sql
   CREATE INDEX idx_cards_card_url ON cards(card_url);
   ```
2. Enable Vercel caching
3. Check internet speed

---

### 3. QR scan is slow

**Problem:** High latency or slow server

**Solution:**
1. Vercel automatically scales
2. Upgrade Supabase plan
3. Add CDN for static assets
4. Check user's internet speed

---

## Security Issues

### 1. ".env file committed to Git"

**Problem:** Credentials exposed publicly

**Solution:**
1. Immediately regenerate Supabase keys
2. Remove .env from Git history:
   ```bash
   git rm --cached .env
   echo ".env" >> .gitignore
   git commit -m "Remove .env file"
   ```
3. Never commit `.env` files again

---

### 2. Can't find .env file

**Problem:** Might be hidden

**Solution:**
**Windows:**
1. Open File Explorer
2. Go to `apps/desktop` folder
3. Click View → Hidden Items
4. Look for `.env` file

Or create via terminal:
```bash
cd apps/desktop
echo REACT_APP_CARD_URL=http://localhost:5000 > .env
```

---

## Data Issues

### 1. Lost all cards after restart

**Problem:** Might be in wrong database location

**Solution:**
Desktop app stores data in:
- **Windows:** `C:\Users\YourUsername\AppData\Roaming\Digital Business Cards\`

---

### 2. Scan count reset

**Problem:** Supabase data lost or table dropped

**Solution:**
1. Check Supabase dashboard
2. If table missing, recreate from SQL
3. Old scan data cannot be recovered without backup

---

### 3. Need to backup cards

**Problem:** Want to save cards safely

**Solution:**
```bash
# Backup Supabase
# Go to Supabase → Backups → Create backup

# Backup Desktop (local file)
cp ~/.config/Digital\ Business\ Cards/cards.db ~/Desktop/cards_backup.db
```

---

## Getting Help

### Still stuck?

1. **Check the docs:**
   - README.md - Overview
   - SETUP.md - Installation
   - API.md - API endpoints
   - ARCHITECTURE.md - System design

2. **Review error message carefully:**
   - Google the exact error message
   - Check Stack Overflow

3. **Check logs:**
   - Desktop: Check console in VS Code
   - Web: Check terminal output
   - Vercel: Check deployment logs

4. **Create an issue:**
   - Describe the problem
   - Include error message
   - Share steps to reproduce

---

## Common Commands for Debugging

```bash
# Check if port is in use
netstat -ano | findstr :5000

# See running Node processes
tasklist | findstr node

# Kill a process by PID
taskkill /PID 1234 /F

# Clear npm cache
npm cache clean --force

# Reinstall everything
cd apps/desktop && rm -r node_modules && npm install
cd ../web && rm -r node_modules && npm install

# Check database
sqlite3 ~/.config/Digital\ Business\ Cards/cards.db
> SELECT * FROM cards;
```

---

## Escalation Path

1. **Check this guide** - Most issues are covered
2. **Review documentation** - API.md, ARCHITECTURE.md
3. **Test in isolation** - Test web separately, desktop separately
4. **Search online** - Google the error with framework name
5. **Create minimal example** - Reproduce issue simply
6. **Ask for help** - With complete error details

---

**Remember:** The error message is your friend! Read it carefully and it usually tells you exactly what's wrong.
