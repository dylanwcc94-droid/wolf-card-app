# Automated Setup Guide

Your Digital Business Cards app now installs automatically with minimal user effort!

## 🚀 Fastest Setup (30 Seconds)

Just double-click one of these files:

### Option 1: `install.bat` (Simplest)
- Installs everything automatically
- Creates basic .env files
- Takes 2-3 minutes
- You manually add Supabase credentials after

### Option 2: `setup.bat` (Guided Setup)
- Installs everything automatically
- Asks you for Supabase credentials
- Explains database setup
- Takes 5-10 minutes

### Option 3: `launch.bat` (Lazy Setup)
- Checks if setup is done
- If not, runs setup.bat automatically
- Otherwise just launches the app
- Just double-click this every time

---

## 📋 Recommended Setup Path

### First Time Ever (10 minutes total)

1. **Double-click `install.bat`**
   - Waits for Node.js check
   - Installs all dependencies (2-3 minutes)
   - Creates .env files
   - Press any key when done

2. **Get Supabase Credentials** (5 minutes)
   - Go to https://supabase.com
   - Sign up / login
   - Create new project
   - Go to Settings > API
   - Copy Project URL and anon key

3. **Edit `apps/web/.env`** (1 minute)
   - Open in any text editor
   - Replace placeholder values
   - Save file

4. **Create Database Tables** (optional, 2 minutes)
   - Instructions in SETUP.md
   - Run SQL in Supabase SQL Editor

5. **Double-click `launch.bat`**
   - App launches instantly!
   - Both servers start
   - You're ready to go!

---

## ⚡ Every Time After That

Just **double-click `launch.bat`** - that's it!

If setup isn't complete, it automatically runs setup first.

---

## 🔄 Setup Process Details

### What `install.bat` Does

```
1. Check Node.js is installed
   ✓ If no → Tell user to install Node.js
   
2. Run npm install:all
   ✓ Installs all dependencies (2-3 min first time)
   
3. Create basic .env files
   ✓ apps/web/.env (with placeholders)
   ✓ apps/desktop/.env (auto-configured)
   
4. Create .setup-complete marker
   ✓ So next time it knows setup is done
```

### What `setup.bat` Does

Everything in `install.bat` PLUS:

```
5. Ask user for Supabase credentials
   ✓ Checks if user has Supabase account
   ✓ Prompts for Project URL
   ✓ Prompts for anon key
   
6. Write .env files automatically
   ✓ Fills in real Supabase credentials
   
7. Show SQL to run
   ✓ Displays database table creation script
   ✓ Guides user through Supabase setup
   
8. Launch the app
   ✓ Starts everything automatically
```

### What `launch.bat` Does (Each Time)

```
1. Check if .setup-complete exists
   ✓ If yes → Skip to step 4
   ✓ If no → Run setup.bat
   
2. Check Node.js is installed
3. Check dependencies are installed
4. Start web server
5. Start desktop app
6. Done!
```

---

## 📝 File Hierarchy

```
Card App/
├── install.bat          ← Run ONCE, first time
├── setup.bat            ← Run ONCE, first time (guided)
├── launch.bat           ← Run EVERY TIME to launch app
├── .setup-complete      ← Created after first setup
├── apps/
│   ├── web/
│   │   ├── .env         ← Auto-created, edit with credentials
│   │   └── node_modules/← Auto-installed
│   └── desktop/
│       ├── .env         ← Auto-created
│       └── node_modules/← Auto-installed
└── ...
```

---

## ✅ Success Indicators

**Setup is working if:**

✓ `install.bat` or `setup.bat` completes without errors
✓ `.setup-complete` file appears in Card App folder
✓ `apps/web/.env` contains your Supabase URL and key
✓ `apps/desktop/.env` contains `REACT_APP_CARD_URL=http://localhost:5000`
✓ Folders `apps/web/node_modules` and `apps/desktop/node_modules` exist

**If any of these are missing, setup failed. Run `install.bat` or `setup.bat` again.**

---

## 🐛 Troubleshooting Automatic Setup

### Problem: "Node.js is not installed"

**Solution:**
1. Download Node.js: https://nodejs.org (LTS)
2. Install with default settings
3. Restart your computer
4. Run `install.bat` again

---

### Problem: Installation hangs or is slow

**Solution:**
- This is normal, especially first time
- npm install can take 2-5 minutes
- Just wait - don't close the window
- If it takes > 10 minutes, Ctrl+C and try again

---

### Problem: "Cannot find module" after install

**Solution:**
1. Delete `apps/web/node_modules` folder
2. Delete `apps/desktop/node_modules` folder
3. Run `install.bat` again

---

### Problem: .env file created but with placeholders

**Solution (2 options):**

Option A - Edit the file:
1. Open `apps/web/.env` in Notepad
2. Replace placeholders with real values
3. Save and close
4. Run `launch.bat`

Option B - Reinstall with guided setup:
1. Delete `.setup-complete` file
2. Run `setup.bat` instead
3. It will ask for your credentials interactively

---

### Problem: Launch still shows "First-time setup required"

**Solution:**
1. Make sure `.setup-complete` file exists in Card App folder
2. If not, run `install.bat` or `setup.bat`
3. Then try `launch.bat` again

---

## 🎯 Which Script to Use?

| Script | Use When | First Time | Every Time |
|--------|----------|-----------|-----------|
| `install.bat` | You want simple setup | ✓ Run this | ✗ Don't use |
| `setup.bat` | You want guided setup | ✓ Run this | ✗ Don't use |
| `launch.bat` | You want to run the app | Optional | ✓ Run this |

**Recommendation:**
- First time: Run `install.bat`
- Every time after: Run `launch.bat`

---

## 📚 Related Files

- **SETUP.md** - Complete manual setup guide
- **GETTING_STARTED.txt** - Quick start overview
- **LAUNCHER_GUIDE.md** - Desktop launcher help
- **TROUBLESHOOTING.md** - Common problems

---

## 💡 How to Share with Others

For users who want to install without coding knowledge:

**Tell them:**
1. Download the whole Card App folder
2. Double-click `install.bat`
3. Follow the prompts
4. Get Supabase credentials from supabase.com
5. Edit `apps/web/.env` with those credentials
6. Double-click `launch.bat` to use the app

**They don't need to:**
- Run npm commands
- Understand the code
- Know about Node.js details
- Do any manual setup

It all happens automatically!

---

## 🎓 Summary

**Old Way:**
- Read SETUP.md (30 minutes)
- Manually run npm install (5 minutes)
- Manually create .env files (10 minutes)
- Manually configure everything (15 minutes)
- Total: ~1 hour

**New Way:**
- Double-click `install.bat` (3 minutes, automatic)
- Edit one .env file (1 minute)
- Done!
- Total: ~10 minutes

**Next Time:**
- Double-click `launch.bat`
- Done!
- Total: 0 minutes (just launching)

Much better! 🚀

---

## ✨ Automatic Features

✓ Node.js checking
✓ Dependency installation
✓ .env file creation
✓ Setup completion tracking
✓ Auto-restart on first-time setup
✓ Error messages with solutions
✓ No manual npm commands needed
✓ Works for non-technical users

---

## 🔄 What If User Deletes Files?

If a user accidentally deletes:

**`.setup-complete`** → Just run `install.bat` again (quick, skips npm)
**`node_modules`** → Just run `install.bat` again (reinstalls)
**`.env` files** → Just run `install.bat` again (recreates them)

Everything is recoverable!

---

**You're all set! Just use `launch.bat` from now on! 🎯**
