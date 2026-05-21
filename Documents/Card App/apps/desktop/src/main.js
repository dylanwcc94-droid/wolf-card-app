const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const isDev = require('electron-is-dev');
const sqlite3 = require('sqlite3').verbose();
const crypto = require('crypto');
const http = require('http');
const fs = require('fs');
const axios = require('axios');

let mainWindow;
let db;

// ======================
// CONFIG
// ======================

const REMOTE_SERVER =
  process.env.CARD_SERVER_URL ||
  'https://card-studio-five.vercel.app';

// ======================
// LOGGING
// ======================

const logFile = path.join(app.getPath('userData'), 'app.log');

function logToFile(message) {
  const timestamp = new Date().toISOString();
  const logLine = `[${timestamp}] ${message}\n`;

  fs.appendFileSync(logFile, logLine);

  console.log(message);
}

// ======================
// DATABASE
// ======================

function initializeDatabase() {
  const dbPath = path.join(app.getPath('userData'), 'cards.db');

  logToFile(`Opening database at: ${dbPath}`);

  db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
      logToFile(`ERROR opening database: ${err.message}`);
      return;
    }

    logToFile('Database opened successfully');
  });

  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS cards (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        title TEXT,
        company TEXT,
        email TEXT,
        phone TEXT,
        website TEXT,
        instagram TEXT,
        facebook TEXT,
        background_color TEXT DEFAULT '#ffffff',
        logo_url TEXT,
        button_color TEXT DEFAULT '#667eea',
        font_color TEXT DEFAULT '#333333',
        page_background_color TEXT DEFAULT '#667eea',
        background_image_url TEXT,
        card_url TEXT UNIQUE NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS scans (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        card_id TEXT NOT NULL,
        scanned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (card_id) REFERENCES cards(id)
      )
    `);

    logToFile('Database tables ready');
  });
}

// ======================
// WINDOW
// ======================

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,

    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  const startUrl = isDev
    ? 'http://localhost:3000'
    : `file://${path.join(__dirname, '../build/index.html')}`;

  logToFile(`[WINDOW] Loading: ${startUrl}`);

  mainWindow.loadURL(startUrl);

  if (isDev) {
    mainWindow.webContents.openDevTools();
  }
}

// ======================
// IMAGE UPLOAD
// ======================

async function uploadImage(imageData, cardId, type) {
  try {
    const response = await axios.post(
      `${REMOTE_SERVER}/api/upload-image`,
      {
        imageData,
        cardId,
        type,
      },
      {
        timeout: 30000,
        maxContentLength: Infinity,
        maxBodyLength: Infinity,
      }
    );

    return response.data?.url || null;
  } catch (err) {
    logToFile(`[UPLOAD ERROR] ${type}: ${err.message}`);

    return null;
  }
}

// ======================
// SAVE CARD
// ======================

ipcMain.handle('save-card', async (event, card) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (!card?.name?.trim()) {
        reject(new Error('Card name is required'));
        return;
      }

      const id = card.id || crypto.randomUUID();

      const cardUrl =
        card.card_url ||
        card.cardUrl ||
        `card-${id.substring(0, 8)}`;

      logToFile(`[SAVE] Saving card: ${card.name}`);

      let logoUrl = card.logoUrl || '';
      let backgroundImageUrl =
        card.backgroundImageUrl || '';

      // ======================
      // UPLOAD LOGO
      // ======================

      if (
        logoUrl &&
        typeof logoUrl === 'string' &&
        logoUrl.startsWith('data:')
      ) {
        const uploadedLogo = await uploadImage(
          logoUrl,
          id,
          'logo'
        );

        if (uploadedLogo) {
          logoUrl = uploadedLogo;
        }
      }

      // ======================
      // UPLOAD BACKGROUND
      // ======================

      if (
        backgroundImageUrl &&
        typeof backgroundImageUrl === 'string' &&
        backgroundImageUrl.startsWith('data:')
      ) {
        const uploadedBg = await uploadImage(
          backgroundImageUrl,
          id,
          'background'
        );

        if (uploadedBg) {
          backgroundImageUrl = uploadedBg;
        }
      }

      // ======================
      // SAVE LOCAL DATABASE
      // ======================

      const sql = `
        INSERT INTO cards (
          id,
          name,
          title,
          company,
          email,
          phone,
          website,
          instagram,
          facebook,
          background_color,
          logo_url,
          button_color,
          font_color,
          page_background_color,
          background_image_url,
          card_url,
          updated_at
        )
        VALUES (
          ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP
        )

        ON CONFLICT(id) DO UPDATE SET
          name = excluded.name,
          title = excluded.title,
          company = excluded.company,
          email = excluded.email,
          phone = excluded.phone,
          website = excluded.website,
          instagram = excluded.instagram,
          facebook = excluded.facebook,
          background_color = excluded.background_color,
          logo_url = excluded.logo_url,
          button_color = excluded.button_color,
          font_color = excluded.font_color,
          page_background_color = excluded.page_background_color,
          background_image_url = excluded.background_image_url,
          card_url = excluded.card_url,
          updated_at = CURRENT_TIMESTAMP
      `;

      db.run(
        sql,
        [
          id,
          card.name || '',
          card.title || '',
          card.company || '',
          card.email || '',
          card.phone || '',
          card.website || '',
          card.instagram || '',
          card.facebook || '',
          card.backgroundColor || '#ffffff',
          logoUrl,
          card.buttonColor || '#667eea',
          card.fontColor || '#333333',
          card.pageBackgroundColor || '#667eea',
          backgroundImageUrl,
          cardUrl,
        ],
        async function (err) {
          if (err) {
            logToFile(`[DB ERROR] ${err.message}`);

            reject(err);

            return;
          }

          logToFile(
            `[SAVE] Card saved locally: ${cardUrl}`
          );

          // ======================
          // SYNC TO REMOTE SERVER
          // ======================

          try {
            await axios.post(
              `${REMOTE_SERVER}/api/sync-card`,
              {
                id,
                name: card.name || '',
                title: card.title || '',
                company: card.company || '',
                email: card.email || '',
                phone: card.phone || '',
                website: card.website || '',
                instagram: card.instagram || '',
                facebook: card.facebook || '',
                backgroundColor:
                  card.backgroundColor || '#ffffff',
                buttonColor:
                  card.buttonColor || '#667eea',
                fontColor:
                  card.fontColor || '#333333',
                pageBackgroundColor:
                  card.pageBackgroundColor ||
                  '#667eea',
                logoUrl,
                backgroundImageUrl,
                card_url: cardUrl,
              },
              {
                timeout: 15000,
              }
            );

            logToFile('[SYNC] Success');
          } catch (syncErr) {
            logToFile(
              `[SYNC ERROR] ${syncErr.message}`
            );
          }

          resolve({
            success: true,
            id,
            cardUrl,
          });
        }
      );
    } catch (err) {
      logToFile(`[SAVE FATAL] ${err.message}`);

      reject(err);
    }
  });
});

// ======================
// GET CARDS
// ======================

ipcMain.handle('get-cards', () => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT * FROM cards ORDER BY created_at DESC',
      (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows || []);
        }
      }
    );
  });
});

// ======================
// GET CARD
// ======================

ipcMain.handle('get-card', (event, id) => {
  return new Promise((resolve, reject) => {
    db.get(
      'SELECT * FROM cards WHERE id = ?',
      [id],
      (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row || null);
        }
      }
    );
  });
});

// ======================
// DELETE CARD
// ======================

ipcMain.handle('delete-card', (event, id) => {
  return new Promise((resolve, reject) => {
    db.run(
      'DELETE FROM cards WHERE id = ?',
      [id],
      function (err) {
        if (err) {
          reject(err);
        } else {
          resolve({
            success: true,
          });
        }
      }
    );
  });
});

// ======================
// LOCAL API SERVER
// ======================

function startCardApiServer() {
  const server = http.createServer((req, res) => {
    res.setHeader(
      'Access-Control-Allow-Origin',
      '*'
    );

    res.setHeader(
      'Content-Type',
      'application/json'
    );

    if (req.method === 'OPTIONS') {
      res.writeHead(200);
      res.end();

      return;
    }

    // ======================
    // HEALTH
    // ======================

    if (req.url === '/api/health') {
      res.writeHead(200);

      res.end(
        JSON.stringify({
          status: 'ok',
        })
      );

      return;
    }

    // ======================
    // GET ALL CARDS
    // ======================

    if (req.url === '/api/cards/all') {
      db.all(
        'SELECT * FROM cards ORDER BY created_at DESC',
        (err, rows) => {
          if (err) {
            res.writeHead(500);

            res.end(
              JSON.stringify({
                error: err.message,
              })
            );
          } else {
            res.writeHead(200);

            res.end(JSON.stringify(rows || []));
          }
        }
      );

      return;
    }

    // ======================
    // GET CARD
    // ======================

    if (req.url.startsWith('/api/card/')) {
      const cardUrl = decodeURIComponent(
        req.url
          .replace('/api/card/', '')
          .split('?')[0]
      );

      db.get(
        'SELECT * FROM cards WHERE card_url = ?',
        [cardUrl],
        (err, row) => {
          if (err) {
            res.writeHead(500);

            res.end(
              JSON.stringify({
                error: err.message,
              })
            );
          } else if (!row) {
            res.writeHead(404);

            res.end(
              JSON.stringify({
                error: 'Card not found',
              })
            );
          } else {
            res.writeHead(200);

            res.end(JSON.stringify(row));
          }
        }
      );

      return;
    }

    // ======================
    // NOT FOUND
    // ======================

    res.writeHead(404);

    res.end(
      JSON.stringify({
        error: 'Not found',
      })
    );
  });

  server.listen(3001, '127.0.0.1', () => {
    logToFile(
      '[API] Running at http://127.0.0.1:3001'
    );
  });
}

// ======================
// APP READY
// ======================

app.whenReady().then(() => {
  try {
    initializeDatabase();

    startCardApiServer();

    createWindow();

    logToFile('[APP] Ready');
  } catch (err) {
    logToFile(`[STARTUP ERROR] ${err.message}`);
  }
});

// ======================
// APP EVENTS
// ======================

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});