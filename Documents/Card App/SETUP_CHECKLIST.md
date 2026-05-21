# Digital Business Cards - Setup Checklist

Copy this checklist and check off each item as you complete it.

## Pre-Setup
- [ ] Node.js installed (download from nodejs.org if not)
- [ ] VS Code open with this project folder
- [ ] Internet connection available
- [ ] Have 30 minutes of free time

## Installation Phase (5 minutes)
- [ ] Terminal open in project root
- [ ] Run: `npm run install:all`
- [ ] Wait for all dependencies to install
- [ ] No red error messages after install

## Supabase Setup (10 minutes)
- [ ] Visit https://supabase.com
- [ ] Created Supabase account
- [ ] Created new project
- [ ] Waited for project to initialize
- [ ] Went to SQL Editor
- [ ] Copied and ran SQL setup script
- [ ] Tables created (cards and scans)
- [ ] Went to Settings > API
- [ ] Copied Project URL
- [ ] Copied anon public key

## Configuration Phase (5 minutes)

### Web App Configuration
- [ ] Created `apps/web/.env` file
- [ ] Added SUPABASE_URL
- [ ] Added SUPABASE_KEY
- [ ] Added PORT=5000
- [ ] Saved the file

### Desktop App Configuration
- [ ] Created `apps/desktop/.env` file
- [ ] Added REACT_APP_CARD_URL=http://localhost:5000
- [ ] Saved the file

## Startup Phase (5 minutes)

### Terminal 1 - Web Server
- [ ] Opened new terminal
- [ ] Ran: `cd apps/web`
- [ ] Ran: `npm run dev`
- [ ] See "Server running on port 5000"
- [ ] Left this terminal running

### Terminal 2 - Desktop App
- [ ] Opened another new terminal
- [ ] Ran: `cd apps/desktop`
- [ ] Ran: `npm run dev`
- [ ] React build starting
- [ ] Electron app window opened
- [ ] Desktop app is visible

## Testing Phase (5 minutes)

### Create First Card
- [ ] Click "+ New Card" button
- [ ] Enter your full name
- [ ] Enter job title
- [ ] Enter company name
- [ ] Enter email address
- [ ] Enter phone number
- [ ] Enter website (optional)
- [ ] Choose background color
- [ ] Enter logo URL (optional)
- [ ] Click "Create Card"
- [ ] Card appears in list

### View Card Details
- [ ] Click on your card in the list
- [ ] Card preview displays on right
- [ ] All information shows correctly
- [ ] QR code appears
- [ ] Scan count shows (should be 0)

### Test QR Code
- [ ] Right-click QR code
- [ ] Save image to desktop
- [ ] Open camera on phone
- [ ] Scan the QR code image
- [ ] Your card displays on phone
- [ ] All contact info shows
- [ ] Shows "Hosted by Wolf Industries"
- [ ] Shows scan count (might be 0-1)
- [ ] Email/phone/website buttons work

### Test Scan Tracking
- [ ] Scan QR code again
- [ ] Go back to desktop app
- [ ] Select card again
- [ ] Scan count increased by 1
- [ ] Success! 🎉

## Advanced Features (Optional)

### Edit Card
- [ ] Select card from list
- [ ] Click "Edit" button
- [ ] Change one detail (e.g., phone)
- [ ] Click "Update Card"
- [ ] Verify change saved
- [ ] QR code still works
- [ ] Card URL unchanged

### Delete Card
- [ ] Select a test card
- [ ] Click "Delete" button
- [ ] Confirm deletion
- [ ] Card removed from list

### Multiple Cards
- [ ] Create 2-3 more test cards
- [ ] Test switching between them
- [ ] Verify each has unique QR code
- [ ] Verify each has correct info

## Documentation Phase

- [ ] Read SETUP.md (complete setup steps)
- [ ] Read QUICK_REFERENCE.md (commands)
- [ ] Skim ARCHITECTURE.md (how it works)
- [ ] Bookmark TROUBLESHOOTING.md (for later)

## Pre-Production Phase (Optional - Next Week)

- [ ] Review DEPLOYMENT.md
- [ ] Decide on deployment platform
- [ ] Register Vercel account
- [ ] Connect GitHub repository
- [ ] Set environment variables in Vercel
- [ ] Deploy web app
- [ ] Update desktop .env with Vercel URL
- [ ] Build desktop installer: `npm run build:desktop`
- [ ] Test installer on another PC
- [ ] Plan how to distribute cards

## Final Verification

- [ ] Desktop app launches without errors
- [ ] Web server starts without errors
- [ ] Can create cards
- [ ] QR codes scan correctly
- [ ] Cards display on phone
- [ ] Scan count increments
- [ ] Can edit cards
- [ ] Can delete cards
- [ ] "Wolf Industries" branding visible
- [ ] All contact info displays correctly

## Success Criteria

If all of the above are checked, your app is working perfectly! 🎉

You can now:
✅ Create unlimited digital business cards
✅ Customize each card uniquely
✅ Generate QR codes
✅ Share cards with anyone
✅ Track how many times they're scanned
✅ Edit cards anytime
✅ Access from any device

---

## Troubleshooting Quick Links

If you hit an issue during setup:

- **Installation fails** → TROUBLESHOOTING.md (Installation Issues)
- **Desktop app won't start** → TROUBLESHOOTING.md (Desktop App Issues)
- **Web server won't start** → TROUBLESHOOTING.md (Web Server Issues)
- **QR code doesn't work** → TROUBLESHOOTING.md (QR Code Issues)
- **Can't find Supabase keys** → SETUP.md (Step 5: Get Your Supabase Credentials)
- **Port already in use** → TROUBLESHOOTING.md (search "already in use")

---

## Time Estimate

- Pre-Setup: 2 minutes
- Installation: 5 minutes
- Supabase Setup: 10 minutes
- Configuration: 5 minutes
- Startup: 5 minutes
- Testing: 5 minutes
- **Total: ~30 minutes**

---

## Notes

Use this space to write down:
- Supabase Project Name: _______________
- Supabase URL: _______________
- Date Setup Completed: _______________
- First Card Created: _______________
- First QR Code Scan: _______________

---

## What's Next?

After completing all checkmarks:

1. Create your real business cards
2. Share QR codes with contacts
3. Monitor scan counts
4. Edit and refine your cards
5. When ready, deploy to Vercel (see DEPLOYMENT.md)
6. Build Windows installer for distribution
7. Share your app with others!

---

Print this checklist and have fun! 🎯
