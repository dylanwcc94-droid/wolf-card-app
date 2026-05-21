# Deployment Guide

## Overview

Your Digital Business Cards app has two components that deploy separately:

1. **Desktop App** - Windows executable (distributed to users)
2. **Web App** - Cloud-hosted card viewer (Vercel)

## Step 1: Deploy Web App to Vercel

### Prerequisites
- GitHub account
- Vercel account (free at vercel.com)

### Steps

1. **Push code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR-USERNAME/digital-business-cards.git
   git push -u origin main
   ```

2. **Go to Vercel:**
   - Visit https://vercel.com
   - Click "Import Project"
   - Select your GitHub repository

3. **Configure Environment Variables:**
   - In the Vercel dashboard, go to "Settings" → "Environment Variables"
   - Add these variables:
     ```
     SUPABASE_URL=your_supabase_url
     SUPABASE_KEY=your_supabase_anon_key
     PORT=5000
     ```

4. **Deploy:**
   - Click "Deploy"
   - Wait for the deployment to complete
   - You'll get a URL like: `https://digital-business-cards-abc123.vercel.app`

## Step 2: Update Desktop App Configuration

1. Open `apps/desktop/.env`
2. Change the URL from localhost to your Vercel URL:
   ```
   REACT_APP_CARD_URL=https://digital-business-cards-abc123.vercel.app
   ```

3. Rebuild the desktop app:
   ```bash
   cd apps/desktop
   npm run build
   ```

## Step 3: Distribute Desktop App

Users can now:

1. Download the installer from your `apps/desktop/dist/` folder
2. Double-click to install
3. Launch the app
4. Create cards
5. Share QR codes with anyone

The QR codes will always work because they point to your Vercel URL, which never changes.

## Syncing Cards Between Desktop and Vercel

Your cards are stored in two places:

- **Desktop**: SQLite database (for local storage and editing)
- **Vercel**: Supabase database (for web access)

### Manual Sync Option 1: Copy Cards to Supabase

Create a sync script in `apps/desktop/src/sync.js`:

```javascript
const axios = require('axios');
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./cards.db');
const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL;
const SUPABASE_KEY = process.env.REACT_APP_SUPABASE_KEY;

db.all('SELECT * FROM cards', async (err, cards) => {
  for (const card of cards) {
    try {
      await axios.post(`${SUPABASE_URL}/rest/v1/cards`, card, {
        headers: {
          'Authorization': `Bearer ${SUPABASE_KEY}`,
          'Content-Type': 'application/json',
          'apikey': SUPABASE_KEY
        }
      });
    } catch (error) {
      console.log(`Card ${card.id} already exists`);
    }
  }
  console.log('Sync complete!');
  process.exit(0);
});
```

### Automatic Sync Option 2: Sync When Saving

Update the `save-card` handler in `apps/desktop/src/main.js` to also save to Supabase:

```javascript
ipcMain.handle('save-card', async (event, card) => {
  // First save to local SQLite
  // Then sync to Supabase
  try {
    await axios.post(
      `${SUPABASE_URL}/rest/v1/cards`,
      { ...card, id: id, card_url: cardUrl },
      {
        headers: {
          'Authorization': `Bearer ${SUPABASE_KEY}`,
          'apikey': SUPABASE_KEY
        }
      }
    );
  } catch (error) {
    console.log('Supabase sync failed:', error.message);
    // Still save locally even if sync fails
  }
});
```

## Building Desktop Installer for Distribution

### Windows Installer

The `npm run build` command automatically creates:
- Installer: `apps/desktop/dist/Digital Business Cards Setup X.X.X.exe`
- Portable version: `apps/desktop/dist/Digital Business Cards X.X.X.exe`

### Share with Users

1. Upload the installer to a cloud storage (Google Drive, Dropbox, etc.)
2. Share the download link
3. Users can download and run the installer
4. The app will automatically update to use your Vercel URL

## Updating Your App

### Update Web App

```bash
git add .
git commit -m "Feature: Add new card customization options"
git push origin main
```

Vercel automatically redeploys on every push.

### Update Desktop App

Users need to download and install the new version:

```bash
cd apps/desktop
npm run build
# Share the new installer from dist/ folder
```

## Monitoring & Analytics

### Monitor Web App
- Visit Vercel dashboard to see:
  - Traffic and performance
  - Deployment history
  - Error logs

### Monitor Scan Data
- Go to Supabase dashboard
- View the `scans` table
- Check scan counts per card

## Troubleshooting Deployment

### Cards Not Showing on Web After Deploy

1. Verify Supabase credentials in Vercel environment variables
2. Check that the `cards` table exists in Supabase
3. Make sure the card_url is unique for each card

### QR Codes Don't Work

1. Verify `REACT_APP_CARD_URL` is correct in desktop app
2. Test the URL manually: `https://your-url.vercel.app/card/card-xxxxx`
3. Check Vercel deployment logs for errors

### Desktop App Won't Connect to Web

1. Make sure internet connection is working
2. Check firewall isn't blocking HTTPS requests
3. Verify Vercel deployment is live

## Scaling Tips

### For Many Cards
- Supabase has generous free limits (500MB database)
- Use Vercel for unlimited deployments

### For High Traffic
- Upgrade Vercel plan for better performance
- Upgrade Supabase if you hit database limits

### Security
- Never share your `SUPABASE_KEY` in public repositories
- Use GitHub Secrets for sensitive credentials
- Implement RLS (Row Level Security) in Supabase for production

## Next Steps

1. Deploy web app to Vercel
2. Update desktop app URL
3. Build and distribute installer
4. Start creating and sharing cards!

For help, refer to the official documentation:
- https://vercel.com/docs
- https://supabase.com/docs
- https://www.electronjs.org/docs
