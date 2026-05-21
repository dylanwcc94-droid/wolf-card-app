# Architecture Documentation

## System Overview

The Digital Business Cards application is a distributed system with three main components:

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  User's Computer                                            │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Windows Desktop App (Electron + React)             │   │
│  │  ├─ Create/Edit Cards                              │   │
│  │  ├─ Local SQLite Database                          │   │
│  │  ├─ QR Code Generation                             │   │
│  │  └─ View Scan Analytics                            │   │
│  └─────────────────────────────────────────────────────┘   │
│                        ↓                                    │
│                   HTTPS API                                │
│                        ↓                                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Cloud Platform (Vercel + Supabase)                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Express Web Server (Vercel)                        │  │
│  │  ├─ Card Display Pages                             │  │
│  │  ├─ QR Code Scan Handler                           │  │
│  │  ├─ Scan Count Tracking                            │  │
│  │  └─ API Endpoints                                  │  │
│  └──────────────────────────────────────────────────────┘  │
│                        ↓                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Supabase (PostgreSQL + Auth)                       │  │
│  │  ├─ Cards Table                                     │  │
│  │  ├─ Scans Table                                     │  │
│  │  └─ Real-time Subscriptions                         │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                        ↑
        Mobile/Desktop (QR Scan)
        - Internet Browser
        - Any Device
```

## Component Architecture

### 1. Desktop App (Electron + React)

**Location:** `apps/desktop/`

**Technology Stack:**
- **Framework:** Electron 27, React 18
- **Database:** SQLite3 (local)
- **UI Components:** React functional components
- **QR Generation:** qrcode.react

**Key Files:**
- `src/main.js` - Electron main process, IPC handlers
- `src/preload.js` - Security bridge for IPC communication
- `src/App.js` - Root React component
- `src/components/CardForm.js` - Card creation/editing form
- `src/components/CardList.js` - List of all cards
- `src/components/CardPreview.js` - Card preview display

**Key Responsibilities:**
- ✅ Create, read, update, delete cards locally
- ✅ Generate static QR codes
- ✅ Store card data in SQLite
- ✅ Display card previews with customization
- ✅ Fetch scan counts from web server
- ✅ Multi-user support (run on any Windows PC)

**IPC Handlers:**
```
electronAPI.saveCard(card) → Promise
electronAPI.getCards() → Promise<Card[]>
electronAPI.getCard(id) → Promise<Card>
electronAPI.deleteCard(id) → Promise
electronAPI.getScanCount(cardId) → Promise<number>
```

### 2. Web Server (Node.js + Express)

**Location:** `apps/web/`

**Technology Stack:**
- **Framework:** Express 4.18
- **Database:** Supabase (PostgreSQL)
- **Database Client:** @supabase/supabase-js
- **Server:** Node.js

**Key Files:**
- `src/index.js` - Express server, routes, and handlers

**Key Responsibilities:**
- ✅ Serve card view pages
- ✅ Handle QR code scans
- ✅ Track scan counts
- ✅ Provide REST API endpoints
- ✅ Serve static assets
- ✅ CORS handling

**API Endpoints:**
```
GET  /api/health                    - Health check
GET  /api/card/:cardUrl             - Get card data (increments scan)
GET  /api/card/:cardId/scans        - Get scan count
GET  /card/:cardUrl                 - Display card as HTML
```

### 3. Database (Supabase)

**Location:** Cloud-hosted PostgreSQL

**Tables:**

#### Cards Table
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

CREATE INDEX idx_cards_card_url ON cards(card_url);
```

#### Scans Table
```sql
CREATE TABLE scans (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  card_id TEXT NOT NULL REFERENCES cards(id) ON DELETE CASCADE,
  count INTEGER DEFAULT 1,
  UNIQUE(card_id)
);
```

## Data Flow

### Creating a Card

```
Desktop App (User)
    ↓
CardForm Component
    ↓
electronAPI.saveCard(card)
    ↓
Electron Main Process
    ↓
SQLite Database (Local)
    ↓
Success Response with Card ID
    ↓
UI Updates - Card added to list
```

### Scanning a QR Code

```
QR Code (phone/device)
    ↓
https://your-app.vercel.app/card/card-xxxxx
    ↓
Express Server
    ↓
Query Supabase for card data
    ↓
Increment scan count in Supabase
    ↓
Generate HTML response
    ↓
Mobile Browser displays card
    ↓
User sees:
- Name, title, company
- Contact details with action buttons
- Scan count
- "Hosted by Wolf Industries" footer
```

### Viewing Scan Statistics

```
Desktop App (Select Card)
    ↓
loadScanCount(cardId)
    ↓
axios.get(/api/card/:cardId/scans)
    ↓
Express Server queries Supabase
    ↓
Return { scans: number }
    ↓
Desktop App displays count
```

## Deployment Architecture

### Development
```
Desktop App (localhost:3000/5000)
    ↓
Web Server (localhost:5000)
    ↓
Supabase (Cloud)
```

### Production
```
Desktop App (Distributed as .exe)
    ↓
Web Server (https://your-app.vercel.app)
    ↓
Supabase (Cloud)
```

## Security Model

### Desktop App
- **IPC Security:** Uses preload script with context isolation
- **Database:** Local SQLite - no network access
- **Credentials:** None stored (stateless)

### Web Server
- **Environment Variables:** Sensitive keys stored in .env (not in code)
- **CORS:** Enabled for all origins (dev), restrict in production
- **Database:** Supabase anon key (read-only access for public cards)

### Database (Supabase)
- **Authentication:** Anon key for public access
- **Data:** Cards and scans are public
- **Future:** Implement RLS (Row Level Security) for user-owned data

## Scalability Considerations

### Current Limits
- **Supabase Free:** 500MB database, 2GB bandwidth
- **Vercel Free:** Unlimited deployments, good performance
- **Desktop:** Limited by user's hardware

### Scaling Strategies

**If Database Grows:**
- Migrate to Supabase Pro ($25/month)
- Implement pagination for card listing
- Add caching layer (Redis)

**If Traffic Increases:**
- Vercel automatically scales
- Add CDN for static assets
- Implement rate limiting

**If Desktop Users Increase:**
- Build installer with auto-updates
- Implement cloud sync for cards
- Add user authentication

## Extensibility

### Future Enhancements

**Desktop App:**
```javascript
// Add team collaboration
- Share card access with colleagues
- Sync to cloud with authentication
- Advanced analytics dashboard
- Card templates library
- A/B testing for different card designs
```

**Web Server:**
```javascript
// Add user management
- User authentication
- Card ownership verification
- Admin dashboard
- Export scan data
- Custom domain support
- Email notifications on scans
```

**Database:**
```javascript
// Enhanced analytics
- Geographic location of scans
- Device type tracking
- Referrer information
- Time-based analytics
```

## Performance Optimization

### Desktop App
- **React.memo** for component optimization
- **Lazy loading** for card list
- **SQLite indexing** on card_url

### Web Server
- **Caching** response headers for static assets
- **Compression** using gzip
- **Connection pooling** for database

### Database
- **Indexes** on frequently queried columns
- **Connection limits** per tier
- **Query optimization** using explain plans

## Monitoring & Maintenance

### Desktop App
- Local error logs
- Crash reporting (can be added)
- Update mechanism (future)

### Web Server
- Vercel built-in monitoring
- Error tracking (can integrate Sentry)
- Performance metrics

### Database
- Supabase dashboard monitoring
- Database size tracking
- Backup management

## Development Workflow

```
Developer
    ↓
Edit Code (Desktop or Web)
    ↓
Local Development Environment
    ├─ Desktop: npm run dev
    ├─ Web: npm run dev
    └─ Database: Supabase
    ↓
Test Locally
    ├─ Create cards
    ├─ Generate QR codes
    ├─ Scan on phone
    └─ Verify scan count
    ↓
Commit to Git
    ↓
Web: Auto-deploys to Vercel
Desktop: Manual build & distribution
```

## Configuration Management

### Environment Variables

**Desktop (.env)**
```
REACT_APP_CARD_URL=https://your-app.vercel.app
```

**Web (.env)**
```
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_KEY=eyJxxx...
PORT=5000
```

## Error Handling

### Desktop App
- Try-catch blocks for database operations
- User-friendly error messages
- Graceful fallbacks

### Web Server
- Structured error responses (404, 500, etc.)
- Logging for debugging
- Health check endpoint

### Database
- Constraint validation
- Transaction rollback on errors
- Automatic indexing

## Testing Strategy

### Unit Tests
- Component testing (React)
- Database operations
- API endpoints

### Integration Tests
- Card creation → QR scan → Display
- Scan counting workflow
- Error scenarios

### End-to-End Tests
- Full user journey
- Cross-platform compatibility
- Performance benchmarks

## Disaster Recovery

### Data Backup
- Supabase automatic backups
- Desktop SQLite backup daily
- GitHub version control

### Recovery Procedure
- Restore from Supabase snapshot
- Re-sync desktop data
- Verify data integrity

---

This architecture is designed to be:
- **Reliable:** Multiple layers of data persistence
- **Scalable:** Cloud-first with auto-scaling
- **Maintainable:** Modular components
- **Secure:** Environment variables, IPC isolation
- **User-friendly:** Intuitive UI, quick deployment
