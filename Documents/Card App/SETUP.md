# Quick Start Guide

## Step 1: Extract and Open in VS Code

1. Extract the project to `c:\Users\dylan\Documents\Card App`
2. Open it in Visual Studio Code

## Step 2: Install Dependencies

Open a terminal in VS Code and run:

```bash
npm run install:all
```

This will install dependencies for the desktop app, web server, and shared packages.

## Step 3: Create Supabase Account (Free)

1. Go to https://supabase.com
2. Sign up with GitHub or email (free forever plan)
3. Create a new project:
   - Name: "Digital Business Cards"
   - Password: Create a strong password
   - Region: Choose the region closest to you

## Step 4: Create Database Tables

Once your Supabase project is created:

1. Click on "SQL Editor" in the left sidebar
2. Click "New Query"
3. Paste this SQL and click "Run":

```sql
CREATE TABLE cards (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  title TEXT,
  company TEXT,
  email TEXT,
  phone TEXT,
  website TEXT,
  background_color TEXT DEFAULT '#ffffff',
  logo_url TEXT,
  card_url TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE scans (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  card_id TEXT NOT NULL REFERENCES cards(id) ON DELETE CASCADE,
  count INTEGER DEFAULT 1,
  UNIQUE(card_id)
);

CREATE INDEX idx_cards_card_url ON cards(card_url);
```

## Step 5: Get Your Supabase Credentials

1. Click on "Settings" at the bottom left
2. Click on "API"
3. Copy these values:
   - **Project URL** (looks like `https://xxxx.supabase.co`)
   - **anon public** key (under "Project API keys")

## Step 6: Configure Web App

1. Open `apps/web/.env` (create it if it doesn't exist)
2. Add this content (replace with your values from Step 5):

```
PORT=5000
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_KEY=your-anon-public-key-here
```

## Step 7: Configure Desktop App

1. Open `apps/desktop/.env` (create it if it doesn't exist)
2. Add this content:

```
REACT_APP_CARD_URL=http://localhost:5000
```

(Change to your Vercel URL later when deploying)

## Step 8: Start Development Servers

**In VS Code, open TWO terminals:**

### Terminal 1 - Web Server:

```bash
cd apps/web
npm run dev
```

You should see: `Server running on port 5000`

### Terminal 2 - Desktop App:

```bash
cd apps/desktop
npm run dev
```

The Electron app will launch automatically.

## Step 9: Test It Out!

1. **In the Desktop App:**
   - Click "+ New Card"
   - Fill in your information
   - Click "Create Card"
   - Select your card from the list

2. **View the QR Code:**
   - Right-click the QR code → Save image
   - Open it in your phone camera
   - It should show your card with all details

3. **Check Scan Count:**
   - Scan again with your phone
   - The count should increment

## Step 10: Deploy Web App (Later)

When you're ready to share with others:

1. Push code to GitHub
2. Go to https://vercel.com
3. Import your GitHub project
4. Add environment variables:
   - `SUPABASE_URL`
   - `SUPABASE_KEY`
5. Deploy
6. Update Desktop app `.env` with your Vercel URL

## Troubleshooting

### "Cannot find module" errors
```bash
# Delete and reinstall
cd apps/desktop
rm -r node_modules
npm install
```

### Web server won't start
- Make sure port 5000 is not in use
- Check `.env` file has correct Supabase credentials

### Desktop app shows blank screen
- Check web server is running on Terminal 1
- Make sure `REACT_APP_CARD_URL` is set correctly

### QR code scan doesn't show card
- Verify card_url is unique (add timestamp if needed)
- Check Supabase has the card in the database

## Next Steps

1. Create some test cards
2. Customize backgrounds and add logos
3. Share QR codes with people
4. Monitor scan counts
5. Edit cards anytime

## Need Help?

Refer to the [README.md](../README.md) for more detailed information and API documentation.

Happy card sharing! 🎯
