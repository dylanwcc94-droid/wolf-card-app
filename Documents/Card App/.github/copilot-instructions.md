# Copilot Instructions for Digital Business Cards App

This is a full-stack digital business card management system with:
- Windows desktop app (Electron + React) for creating/managing cards
- Web server (Node.js + Express) for card viewing and QR code scanning
- Supabase backend for cloud storage
- Mobile-responsive card display
- QR code generation and scan tracking

## Project Structure

```
apps/
  ├── desktop/ - Electron + React desktop application
  └── web/     - Node.js Express web server
```

## Key Technologies

- **Desktop**: Electron, React, SQLite, QRCode.React
- **Web**: Node.js, Express, Supabase, axios
- **Database**: SQLite (local), Supabase (cloud)
- **Deployment**: Vercel (web app)

## Setup Checklist

- [x] Project structure created
- [x] Desktop app scaffolded with Electron + React
- [x] Web server created with Express
- [x] Database schema designed for Supabase
- [x] QR code generation implemented
- [x] Card preview and customization components created
- [x] Scan tracking system designed
- [ ] Supabase account setup required
- [ ] Web app deployment to Vercel
- [ ] Desktop app installation package

## Important Commands

```bash
# Install all dependencies
npm run install:all

# Development
npm run dev:desktop    # Start desktop app
npm run dev:web        # Start web server

# Build for production
npm run build:desktop  # Build desktop app installer
npm run build:web      # Build web app for deployment
```

## Configuration Files

- `apps/desktop/.env` - Desktop app config (REACT_APP_CARD_URL)
- `apps/web/.env` - Web server config (SUPABASE_URL, SUPABASE_KEY)

## Next Steps

1. Refer to README.md for complete setup instructions
2. Create Supabase account and get API credentials
3. Configure .env files in both desktop and web apps
4. Run development servers
5. Test creating cards and scanning QR codes
6. Deploy web app to Vercel
7. Update desktop app with deployed web URL

## Notes

- Cards are stored locally in SQLite on desktop
- Cards are synced to Supabase for web access
- QR codes point to persistent URLs that don't change
- Scan counts are tracked and displayed
- "Digital Business Card Hosted by Wolf Industries" branding is included on all cards
- All customization happens in the desktop app
