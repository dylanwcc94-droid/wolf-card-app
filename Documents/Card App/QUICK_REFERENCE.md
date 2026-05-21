# QUICK REFERENCE

## Essential Commands

### First Time Setup
```bash
npm run install:all              # Install all dependencies
```

### Development
```bash
npm run dev:desktop              # Start desktop app
npm run dev:web                  # Start web server (in separate terminal)
```

### Building
```bash
npm run build:desktop            # Build desktop installer
npm run build:web                # Build web app
```

## Project URLs

**Development:**
- Desktop App: Launches automatically
- Web Server: http://localhost:5000
- Card View: http://localhost:5000/card/card-xxxxx

**Production:**
- Web App: https://your-app.vercel.app
- Card View: https://your-app.vercel.app/card/card-xxxxx

## Folder Structure Quick Guide

```
Card App/
├── apps/desktop/              ← Windows desktop app
│   ├── src/                   ← Source code
│   ├── public/                ← Static files
│   ├── .env                   ← Configuration (create this)
│   └── package.json           ← Dependencies
│
├── apps/web/                  ← Web server & card viewer
│   ├── src/index.js           ← Express server
│   ├── .env                   ← Configuration (create this)
│   └── package.json           ← Dependencies
│
├── README.md                  ← Full documentation
├── SETUP.md                   ← Step-by-step setup guide
├── DEPLOYMENT.md              ← How to deploy
├── ARCHITECTURE.md            ← Technical architecture
├── API.md                     ← API documentation
└── package.json               ← Root workspace config
```

## Key Files to Configure

1. **apps/desktop/.env** - Your card server URL
   ```
   REACT_APP_CARD_URL=http://localhost:5000
   ```

2. **apps/web/.env** - Supabase credentials
   ```
   SUPABASE_URL=your_supabase_url
   SUPABASE_KEY=your_supabase_key
   PORT=5000
   ```

## First Time Workflow

1. **Setup Supabase:** supabase.com → Create project → Get API keys
2. **Install Dependencies:** `npm run install:all`
3. **Configure .env files:** Add Supabase credentials
4. **Start Web Server:** Terminal 1: `npm run dev:web`
5. **Start Desktop App:** Terminal 2: `npm run dev:desktop`
6. **Create Cards:** Fill in your information, click "Create Card"
7. **Test QR Code:** Save QR code, scan on phone

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "Cannot find module" | `cd apps/[app] && rm -r node_modules && npm install` |
| Web server won't start | Check port 5000 is available, verify .env file |
| Desktop app blank screen | Make sure web server is running on Terminal 1 |
| QR code doesn't work | Verify REACT_APP_CARD_URL matches your server |
| Card not showing on web | Check Supabase credentials, verify card table exists |

## Feature Checklist

✅ Create multiple business cards
✅ Customize background colors
✅ Upload/add company logos
✅ Generate static QR codes
✅ Track QR code scans
✅ View cards on any phone/browser
✅ Edit cards anytime
✅ Run on any Windows PC
✅ Mobile-responsive design
✅ "Hosted by Wolf Industries" branding
✅ Email/Phone/Website action buttons
✅ Cloud-based (Vercel + Supabase)

## Production Checklist

- [ ] Create Supabase account
- [ ] Create database tables
- [ ] Get API credentials
- [ ] Configure .env files
- [ ] Test locally
- [ ] Deploy web app to Vercel
- [ ] Update desktop app with Vercel URL
- [ ] Build desktop installer
- [ ] Share with users

## Support & Documentation

- **README.md** - Full project overview
- **SETUP.md** - Step-by-step setup instructions
- **DEPLOYMENT.md** - Deployment to production
- **ARCHITECTURE.md** - Technical architecture
- **API.md** - API documentation

## Important Notes

⚠️ **Never commit .env files to Git**
⚠️ **Keep Supabase credentials secret**
⚠️ **Use Vercel for web app deployment**
✅ **Desktop app works offline (needs internet for QR scanning)**
✅ **All data syncs to cloud via web server**
