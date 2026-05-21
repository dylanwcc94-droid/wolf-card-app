# Digital Business Cards Application

A multi-platform application for creating, managing, and sharing digital business cards with QR codes. Works on Windows desktop and is accessible from any phone or laptop.

## Features

✅ **Windows Desktop App** (Electron + React)
- Create and manage multiple digital business cards
- Customize card backgrounds and logos
- Local database storage for editing later
- Generate static QR codes
- View scan analytics

✅ **Web Platform** (Node.js + Express)
- Public card viewing when QR codes are scanned
- Cloud-based storage using Supabase
- Responsive mobile design
- "Digital Business Card Hosted by Wolf Industries" branding
- Scan count tracking
- One-click email/phone/website actions

✅ **Architecture**
- Desktop and web apps separated for modularity
- SQLite database on local machine (desktop)
- Supabase cloud database for web platform
- Vercel deployment ready for web app

## Project Structure

```
.
├── apps/
│   ├── desktop/          # Electron + React desktop app
│   │   ├── src/
│   │   │   ├── main.js          # Electron main process
│   │   │   ├── preload.js       # IPC bridge
│   │   │   ├── App.js           # React app
│   │   │   ├── components/      # React components
│   │   │   └── index.js         # React entry point
│   │   ├── public/              # Static assets
│   │   └── package.json
│   └── web/              # Express web server + Supabase
│       ├── src/
│       │   └── index.js         # Express server
│       ├── public/              # Static files
│       └── package.json
├── package.json          # Root workspace config
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js 16+ and npm
- Windows OS for desktop app
- Supabase account (free tier available)
- Vercel account (for web deployment)

### 1. Install Dependencies

```bash
# Install all dependencies
npm run install:all
```

### 2. Setup Supabase

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. In the SQL editor, run these queries to create tables:

```sql
-- Cards table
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

-- Scans table
CREATE TABLE scans (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  card_id TEXT NOT NULL REFERENCES cards(id) ON DELETE CASCADE,
  count INTEGER DEFAULT 1,
  UNIQUE(card_id)
);

-- Create index for fast lookups
CREATE INDEX idx_cards_card_url ON cards(card_url);
```

4. Get your API credentials:
   - Go to Settings > API
   - Copy your Project URL (supabase_url)
   - Copy your anon key (supabase_key)

### 3. Configure Desktop App

1. Navigate to `apps/desktop`
2. Copy `.env.example` to `.env`
3. Update the `REACT_APP_CARD_URL` with your deployed web URL (or localhost:5000 for development)

```bash
cd apps/desktop
cp .env.example .env
# Edit .env and add your web URL
```

### 4. Configure Web App

1. Navigate to `apps/web`
2. Copy `.env.example` to `.env`
3. Add your Supabase credentials

```bash
cd apps/web
cp .env.example .env
# Edit .env with your Supabase credentials:
# SUPABASE_URL=your_supabase_url
# SUPABASE_KEY=your_supabase_anon_key
# PORT=5000
```

### 5. Run Development Environment

**Terminal 1 - Start Web Server:**
```bash
cd apps/web
npm run dev
# Server will run on http://localhost:5000
```

**Terminal 2 - Start Desktop App:**
```bash
cd apps/desktop
npm run dev
# App will open automatically
```

## Usage

### Desktop App
1. Click "+ New Card" to create a business card
2. Fill in your information (name, title, company, email, phone, website)
3. Customize background color and add a logo URL
4. Click "Create Card"
5. Select your card from the list to view details
6. Share the QR code with others

### Web (Card Viewing)
When someone scans a QR code:
1. They're taken to your card in a beautiful mobile-friendly design
2. They can click to email, call, or visit your website
3. The scan count increments automatically
4. The card shows "Digital Business Card Hosted by Wolf Industries"

## Deployment

### Deploy Web App to Vercel

1. Push your code to GitHub
2. Sign up at [vercel.com](https://vercel.com)
3. Connect your GitHub repository
4. Add environment variables in Vercel dashboard:
   - `SUPABASE_URL`
   - `SUPABASE_KEY`
5. Deploy!

Your cards will be accessible at: `https://your-app.vercel.app/card/card-xxxxx`

### Update Desktop App

Update the `REACT_APP_CARD_URL` in `apps/desktop/.env` to your Vercel URL:
```
REACT_APP_CARD_URL=https://your-app.vercel.app
```

## Building for Distribution

### Build Desktop App for Windows

```bash
cd apps/desktop
npm run build
```

This will create an installer in the `dist/` folder that you can distribute.

## API Documentation

### GET /api/card/:cardUrl
Returns card data as JSON
- **Response:** Card object with all details

### GET /api/card/:cardId/scans
Returns scan statistics
- **Response:** `{ scans: number }`

### GET /card/:cardUrl
Serves the card as an HTML page with scan tracking
- **Response:** HTML page with card details

## Database Schema

### Cards Table
- `id`: Unique identifier
- `name`: Person's full name
- `title`: Job title
- `company`: Company name
- `email`: Email address
- `phone`: Phone number
- `website`: Website URL
- `background_color`: Hex color code
- `logo_url`: URL to company logo
- `card_url`: Short unique URL (card-xxxxx)
- `created_at`: Creation timestamp
- `updated_at`: Last update timestamp

### Scans Table
- `id`: Auto-incrementing ID
- `card_id`: Reference to cards table
- `count`: Number of times scanned

## Troubleshooting

### QR Code Not Working
- Make sure the `REACT_APP_CARD_URL` in desktop app `.env` matches your deployed web URL
- Check that the web server is running and accessible

### Cards Not Showing on Web
- Verify Supabase credentials are correct in `apps/web/.env`
- Check that the cards table exists in your Supabase database
- Ensure the card_url is unique for each card

### Desktop App Won't Start
- Make sure Node.js is installed
- Try deleting `node_modules` and running `npm install` again
- Check that port 3000 is available

## Security Notes

- Never commit `.env` files with real credentials
- Use Supabase Row Level Security (RLS) in production
- The anon key is intended for client-side use (frontend)
- For production, implement proper authentication

## License

MIT License - Feel free to use and modify!

## Support

For issues or feature requests, please create an issue in the repository.

---

**Built with ❤️ using Electron, React, Node.js, and Supabase**
