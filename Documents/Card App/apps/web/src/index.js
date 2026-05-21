const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { createClient } = require('@supabase/supabase-js');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

dotenv.config();

const app = express();

// Supabase configuration
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'public', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Create scans tracking file
const scansFile = path.join(__dirname, 'scans.json');
if (!fs.existsSync(scansFile)) {
  fs.writeFileSync(scansFile, JSON.stringify({}));
}

// Function to get all scans
function getScans() {
  try {
    const data = fs.readFileSync(scansFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return {};
  }
}

// Function to increment scan count
function incrementScanCount(cardUrl) {
  try {
    const scans = getScans();
    scans[cardUrl] = (scans[cardUrl] || 0) + 1;
    fs.writeFileSync(scansFile, JSON.stringify(scans, null, 2));
    return scans[cardUrl];
  } catch (error) {
    console.error('[SCANS] Error incrementing scan count:', error.message);
    return 0;
  }
}

// Middleware - order matters
app.use(cors());
// Increase payload limits for images
app.use(express.json({ 
  limit: '100mb',
  strict: false
}));
app.use(express.urlencoded({ 
  limit: '100mb',
  extended: true 
}));
app.use(express.static(path.join(__dirname, 'public')));

// Add keep-alive headers for better performance
app.use((req, res, next) => {
  res.set('Connection', 'keep-alive');
  res.set('Keep-Alive', 'timeout=5, max=100');
  next();
});

// Set request timeout to 30 seconds
app.use((req, res, next) => {
  req.setTimeout(30000);
  res.setTimeout(30000);
  next();
});

// Helper function to increment scan count
async function incrementScanCount(cardId) {
  try {
    const { data: existingScan } = await supabase
      .from('scans')
      .select('count')
      .eq('card_id', cardId)
      .single();

    if (existingScan) {
      await supabase
        .from('scans')
        .update({ count: existingScan.count + 1 })
        .eq('card_id', cardId);
    } else {
      await supabase
        .from('scans')
        .insert([{ card_id: cardId, count: 1 }]);
    }
  } catch (error) {
    console.error('Error incrementing scan count:', error);
  }
}

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Get server IP address
app.get('/api/ip', (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'localhost';
  const clientIp = ip.split(',')[0].trim();
  
  // If accessed from localhost, provide the server's actual IP
  if (clientIp === '127.0.0.1' || clientIp === '::1' || clientIp === 'localhost') {
    // Get the actual network IP
    const os = require('os');
    const interfaces = os.networkInterfaces();
    let serverIp = 'localhost';
    
    for (const name of Object.keys(interfaces)) {
      for (const iface of interfaces[name]) {
        // IPv4 and not internal
        if (iface.family === 'IPv4' && !iface.internal) {
          serverIp = iface.address;
          break;
        }
      }
      if (serverIp !== 'localhost') break;
    }
    
    res.json({ ip: serverIp, port: 5000, url: `http://${serverIp}:5000` });
  } else {
    res.json({ ip: clientIp, port: 5000, url: `http://${clientIp}:5000` });
  }
});

// Get scan count for a card
app.get('/api/card/:cardUrl/scans', (req, res) => {
  try {
    const { cardUrl } = req.params;
    const scans = getScans();
    const count = scans[cardUrl] || 0;
    console.log(`[SCANS] Retrieved count for ${cardUrl}: ${count}`);
    res.json({ card_url: cardUrl, scans: count });
  } catch (error) {
    console.error('[SCANS] Error getting count:', error.message);
    res.status(500).json({ error: 'Failed to get scan count' });
  }
});

// Increment scan count for a card
app.post('/api/card/:cardUrl/scan', (req, res) => {
  try {
    const { cardUrl } = req.params;
    const newCount = incrementScanCount(cardUrl);
    console.log(`[SCANS] Incremented ${cardUrl} to ${newCount}`);
    res.json({ card_url: cardUrl, scans: newCount });
  } catch (error) {
    console.error('[SCANS] Error incrementing count:', error.message);
    res.status(500).json({ error: 'Failed to increment scan count' });
  }
});

// Upload image endpoint - stores base64 image as file
app.post('/api/upload-image', (req, res) => {
  const startTime = Date.now();
  try {
    const { imageData, cardId, type } = req.body;
    
    if (!imageData || !cardId || !type) {
      console.log('[UPLOAD] Missing fields');
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const dataSize = Math.round(imageData.length / 1024); // KB
    console.log(`[UPLOAD] Started: ${type} for ${cardId} (${dataSize}KB)`);

    // Generate filename
    const filename = `${type}-${cardId}-${crypto.randomBytes(4).toString('hex')}.png`;
    const filepath = path.join(uploadsDir, filename);

    // Validate directory exists
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // Convert base64 to buffer and save asynchronously
    const matches = imageData.match(/^data:image\/\w+;base64,(.*)$/);
    if (!matches) {
      console.log('[UPLOAD] Invalid format');
      return res.status(400).json({ error: 'Invalid image data format' });
    }

    // Use async write to avoid blocking
    const imageBuffer = Buffer.from(matches[1], 'base64');
    fs.writeFile(filepath, imageBuffer, (err) => {
      const duration = Date.now() - startTime;
      if (err) {
        console.error(`[UPLOAD ERROR] (${duration}ms) Failed to write ${filename}:`, err.message);
        return res.status(500).json({ error: 'Write failed: ' + err.message });
      }

      const imageUrl = `/uploads/${filename}`;
      console.log(`[UPLOAD] ✓ Complete in ${duration}ms: ${imageUrl}`);
      res.json({ url: imageUrl });
    });
  } catch (error) {
    const duration = Date.now() - startTime;
    console.error(`[UPLOAD ERROR] (${duration}ms)`, error.message);
    res.status(500).json({ error: 'Upload failed: ' + error.message });
  }
});

// Sync card to Supabase (called from desktop app)
app.post('/api/sync-card', async (req, res) => {
  try {
    const card = req.body;
    
    if (!card || !card.id || !card.card_url) {
      return res.status(400).json({ error: 'Missing card id or card_url' });
    }

    console.log(`[SYNC] Syncing card to Supabase: ${card.card_url}`);

    // Check if Supabase is configured
    if (!supabaseUrl || !supabaseKey || supabaseUrl === 'https://your-supabase-url.supabase.co') {
      console.log('[SYNC] Supabase not configured, skipping sync');
      return res.json({ success: true, message: 'Supabase not configured' });
    }

    // Upsert card to Supabase
    const { data, error } = await supabase
      .from('cards')
      .upsert([{
        id: card.id,
        card_url: card.card_url,
        name: card.name || '',
        title: card.title || '',
        company: card.company || '',
        email: card.email || '',
        phone: card.phone || '',
        website: card.website || '',
        instagram: card.instagram || '',
        facebook: card.facebook || '',
        background_color: card.backgroundColor || '#ffffff',
        button_color: card.buttonColor || '#0066cc',
        font_color: card.fontColor || '#333333',
        page_background_color: card.pageBackgroundColor || '#f5f5f5',
        logo_url: card.logoUrl || null,
        background_image_url: card.backgroundImageUrl || null,
        updated_at: new Date().toISOString()
      }], 
      { onConflict: 'id' })
      .select();

    if (error) {
      console.error('[SYNC] Supabase error:', error);
      return res.status(500).json({ error: 'Sync failed', details: error.message });
    }

    console.log('[SYNC] ✓ Card synced to Supabase:', card.card_url);
    res.json({ success: true, message: 'Card synced to Supabase', data });
  } catch (error) {
    console.error('[SYNC] Unexpected error:', error);
    res.status(500).json({ error: 'Sync failed', details: error.message });
  }
});

// Get card by short ID
app.get('/api/card/:cardUrl', async (req, res) => {
  try {
    const { cardUrl } = req.params;
    console.log(`[API] Fetching card: ${cardUrl}`);

    // Try Supabase first (if configured)
    if (supabaseUrl && supabaseKey && supabaseUrl !== 'YOUR_SUPABASE_URL') {
      try {
        const { data: card, error } = await supabase
          .from('cards')
          .select('*')
          .eq('card_url', cardUrl)
          .single();

        if (!error && card) {
          console.log('[API] Found card in Supabase');
          await incrementScanCount(card.id);
          return res.json(card);
        }
      } catch (supabaseError) {
        console.log('[API] Supabase not available:', supabaseError.message);
      }
    } else {
      console.log('[API] Supabase not configured');
    }

    // Fall back to desktop app's local API
    console.log('[API] Trying local desktop API...');
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      console.log(`[API] Fetching from http://127.0.0.1:3001/api/card/${encodeURIComponent(cardUrl)}`);
      const desktopResponse = await fetch(`http://127.0.0.1:3001/api/card/${encodeURIComponent(cardUrl)}`, {
        signal: controller.signal,
        timeout: 5000
      });
      clearTimeout(timeoutId);
      
      console.log(`[API] Desktop API response: ${desktopResponse.status}`);
      if (desktopResponse.ok) {
        const card = await desktopResponse.json();
        console.log('[API] Found card in desktop app');
        await incrementScanCount(card.id);
        return res.json(card);
      } else {
        console.log(`[API] Desktop API returned error: ${desktopResponse.status}`);
      }
    } catch (desktopError) {
      console.log('[API] Desktop API error:', desktopError.message);
    }

    // Card not found
    console.log(`[API] Card not found: ${cardUrl}`);
    return res.status(404).json({ 
      error: 'Card not found',
      details: 'The desktop app may not be running or the card does not exist.',
      cardUrl: cardUrl
    });
  } catch (error) {
    console.error('[API] Unexpected error:', error);
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// Get scan statistics for a card
app.get('/api/card/:cardId/scans', async (req, res) => {
  try {
    const { cardId } = req.params;

    const { data: scanData, error } = await supabase
      .from('scans')
      .select('count')
      .eq('card_id', cardId)
      .single();

    if (error) {
      return res.json({ scans: 0 });
    }

    res.json({ scans: scanData?.count || 0 });
  } catch (error) {
    console.error('Error fetching scan stats:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Serve the card view HTML
app.get('/card/:cardUrl', async (req, res) => {
  const startTime = Date.now();
  try {
    const { cardUrl } = req.params;
    console.log(`[HTML] Serving card: ${cardUrl}`);
    let card = null;

    // Try desktop app's local API first (faster, more reliable)
    try {
      console.log('[HTML] Trying local desktop API...');
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

      const desktopResponse = await fetch(`http://127.0.0.1:3001/api/card/${encodeURIComponent(cardUrl)}`, {
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      
      if (desktopResponse.ok) {
        card = await desktopResponse.json();
        const duration = Date.now() - startTime;
        console.log(`[HTML] ✓ Found card in desktop app (${duration}ms)`);
      } else {
        console.log(`[HTML] Desktop API returned ${desktopResponse.status}`);
      }
    } catch (desktopError) {
      console.log(`[HTML] Desktop API error: ${desktopError.message}`);
    }

    // Fall back to Supabase (if configured)
    if (!card && supabaseUrl && supabaseKey && supabaseUrl !== 'YOUR_SUPABASE_URL') {
      try {
        console.log('[HTML] Trying Supabase...');
        const { data: supabaseCard, error } = await supabase
          .from('cards')
          .select('*')
          .eq('card_url', cardUrl)
          .single();

        if (!error && supabaseCard) {
          card = supabaseCard;
          const duration = Date.now() - startTime;
          console.log(`[HTML] ✓ Found card in Supabase (${duration}ms)`);
        }
      } catch (supabaseError) {
        console.log('[HTML] Supabase error:', supabaseError.message);
      }
    }

    if (!card) {
      const duration = Date.now() - startTime;
      console.log(`[HTML] ✗ Card not found after ${duration}ms: ${cardUrl}`);
      return res.status(404).send(`
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Card Not Found</title>
            <style>
              * { margin: 0; padding: 0; box-sizing: border-box; }
              body {
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
              }
              .container {
                background: white;
                border-radius: 16px;
                padding: 40px;
                max-width: 500px;
                width: 100%;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                text-align: center;
              }
              h1 {
                font-size: 48px;
                margin-bottom: 20px;
              }
              .error-message {
                font-size: 18px;
                color: #333;
                margin-bottom: 20px;
                line-height: 1.6;
              }
              .details {
                background: #f5f5f5;
                padding: 15px;
                border-radius: 8px;
                margin: 20px 0;
                font-family: monospace;
                font-size: 12px;
                word-break: break-all;
                color: #666;
              }
              .troubleshooting {
                text-align: left;
                margin: 20px 0;
                padding: 15px;
                background: #f9f9f9;
                border-left: 4px solid #667eea;
                border-radius: 4px;
              }
              .troubleshooting h3 {
                margin-bottom: 10px;
                color: #667eea;
                font-size: 14px;
              }
              .troubleshooting ul {
                list-style: none;
                font-size: 13px;
                color: #555;
                line-height: 1.8;
              }
              .troubleshooting li:before {
                content: "✓ ";
                color: #667eea;
                font-weight: bold;
                margin-right: 8px;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>❌</h1>
              <div class="error-message">
                <strong>Card Not Found</strong>
              </div>
              <p style="color: #666; margin-bottom: 20px; font-size: 14px;">
                The business card you're looking for doesn't exist or isn't currently accessible.
              </p>
              <div class="details">
                Card ID: ${cardUrl}
              </div>
              <div class="troubleshooting">
                <h3>How to fix this:</h3>
                <ul>
                  <li>Make sure the desktop app is running</li>
                  <li>The desktop app must be on the same WiFi network</li>
                  <li>Create the card in the desktop app first</li>
                  <li>Verify the card URL is correct</li>
                  <li>Try refreshing the page</li>
                </ul>
              </div>
            </div>
          </body>
        </html>
      `);
    }

    // Increment scan count
    incrementScanCount(cardUrl);

    // Generate HTML for the card
    const html = generateCardHTML(card);
    res.send(html);
  } catch (error) {
    console.error('[HTML] Error serving card:', error);
    res.status(500).send('Server error');
  }
});

// Helper function to adjust brightness of hex color
function adjustBrightness(hexColor, percent) {
  // Convert hex to RGB
  let hex = hexColor.replace('#', '');
  let r = parseInt(hex.substring(0, 2), 16);
  let g = parseInt(hex.substring(2, 4), 16);
  let b = parseInt(hex.substring(4, 6), 16);

  // Adjust brightness
  r = Math.min(255, Math.max(0, r + (255 * percent / 100)));
  g = Math.min(255, Math.max(0, g + (255 * percent / 100)));
  b = Math.min(255, Math.max(0, b + (255 * percent / 100)));

  // Convert back to hex
  return '#' + [r, g, b].map(x => {
    const hex = Math.round(x).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
}

// Generate card HTML
function generateCardHTML(card) {
  // Determine body background styling
  let bodyBackgroundStyle = '';
  if (card.background_image_url) {
    bodyBackgroundStyle = `background-image: url('${card.background_image_url}'); background-size: cover; background-position: center; background-attachment: fixed;`;
  } else {
    // Use gradient with custom color
    const bgColor = card.page_background_color || '#667eea';
    bodyBackgroundStyle = `background: linear-gradient(135deg, ${bgColor} 0%, ${adjustBrightness(bgColor, -20)} 100%);`;
  }

  // Color for links in contact info
  const buttonColor = card.button_color || '#667eea';
  const fontColor = card.font_color || '#333333';
  const cardBgColor = card.background_color || '#ffffff';

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <meta name="description" content="Digital business card for ${card.name}">
      <meta http-equiv="X-UA-Compatible" content="ie=edge">
      <title>${card.name} - Digital Business Card</title>
      ${card.logo_url ? `<link rel="preload" as="image" href="${card.logo_url}">` : ''}
      ${card.background_image_url ? `<link rel="preload" as="image" href="${card.background_image_url}">` : ''}
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
            'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
          ${bodyBackgroundStyle}
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        .container {
          width: 100%;
          max-width: 500px;
        }

        .card {
          background-color: ${cardBgColor};
          border-radius: 16px;
          padding: 40px 30px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          text-align: center;
          margin-bottom: 20px;
          color: ${fontColor};
        }

        .logo {
          max-width: 100px;
          max-height: 100px;
          margin: 0 auto 20px;
          object-fit: contain;
        }

        h1 {
          font-size: 28px;
          margin-bottom: 8px;
          color: ${fontColor};
        }

        .title {
          font-size: 16px;
          color: ${adjustBrightness(fontColor, 20)};
          margin-bottom: 5px;
        }

        .company {
          font-size: 16px;
          color: ${adjustBrightness(fontColor, 20)};
          margin-bottom: 25px;
          font-weight: 500;
        }

        .divider {
          height: 1px;
          background-color: rgba(0, 0, 0, 0.1);
          margin: 25px 0;
        }

        .contact-info {
          text-align: left;
          margin: 20px 0;
        }

        .contact-item {
          margin: 12px 0;
          font-size: 14px;
          line-height: 1.4;
        }

        .contact-label {
          font-weight: 600;
          color: ${fontColor};
        }

        .contact-value {
          color: ${adjustBrightness(fontColor, 15)};
          word-break: break-all;
        }

        .footer {
          font-size: 11px;
          color: ${adjustBrightness(fontColor, 40)};
          margin-top: 25px;
          padding-top: 15px;
          border-top: 1px solid rgba(0, 0, 0, 0.1);
        }

        .action-buttons {
          display: flex;
          gap: 10px;
          margin-top: 20px;
          flex-wrap: wrap;
        }

        .action-btn {
          flex: 1;
          min-width: 120px;
          padding: 12px 20px;
          border: none;
          border-radius: 8px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          background-color: ${buttonColor};
          color: white;
        }

        .action-btn:hover {
          background-color: ${adjustBrightness(buttonColor, -15)};
          transform: scale(1.05);
        }

        .email-btn, .call-btn, .website-btn, .save-btn {
          background-color: ${buttonColor};
        }

        .email-btn:hover, .call-btn:hover, .website-btn:hover, .save-btn:hover {
          background-color: ${adjustBrightness(buttonColor, -15)};
        }

        @media (max-width: 480px) {
          .card {
            padding: 30px 20px;
          }

          h1 {
            font-size: 24px;
          }

          .action-buttons {
            flex-direction: column;
          }

          .action-btn {
            min-width: auto;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="card">
          ${card.logo_url ? `<img src="${card.logo_url}" alt="Logo" class="logo" onerror="this.style.display='none'">` : ''}
          
          <h1>${card.name}</h1>
          ${card.title ? `<div class="title">${card.title}</div>` : ''}
          ${card.company ? `<div class="company">${card.company}</div>` : ''}

          <div class="divider"></div>

          <div class="contact-info">
            ${card.email ? `
              <div class="contact-item">
                <div class="contact-label" style="color: ${fontColor};">Email</div>
                <div class="contact-value"><a href="mailto:${card.email}" style="color: ${fontColor}; text-decoration: none;">${card.email}</a></div>
              </div>
            ` : ''}
            ${card.phone ? `
              <div class="contact-item">
                <div class="contact-label" style="color: ${fontColor};">Phone</div>
                <div class="contact-value"><a href="tel:${card.phone}" style="color: ${fontColor}; text-decoration: none;">${card.phone}</a></div>
              </div>
            ` : ''}
            ${card.website ? `
              <div class="contact-item">
                <div class="contact-label" style="color: ${fontColor};">Website</div>
                <div class="contact-value"><a href="${card.website}" target="_blank" rel="noopener noreferrer" style="color: ${fontColor}; text-decoration: none;">${card.website}</a></div>
              </div>
            ` : ''}
          </div>
          ${card.instagram ? `
            <div class="contact-item">
              <div class="contact-label" style="color: ${fontColor};">Instagram</div>
              <div class="contact-value"><a href="${card.instagram}" target="_blank" rel="noopener noreferrer" style="color: ${fontColor}; text-decoration: none;">${card.instagram}</a></div>
            </div>
          ` : ''}
          ${card.facebook ? `
            <div class="contact-item">
              <div class="contact-label" style="color: ${fontColor};">Facebook</div>
              <div class="contact-value"><a href="${card.facebook}" target="_blank" rel="noopener noreferrer" style="color: ${fontColor}; text-decoration: none;">${card.facebook}</a></div>
            </div>
          ` : ''}
          ,/div>

          <div class="action-buttons">
            ${card.email ? `<a href="mailto:${card.email}" class="action-btn email-btn">📧 Email</a>` : ''}
            ${card.phone ? `<a href="tel:${card.phone}" class="action-btn call-btn">📱 Call</a>` : ''}
            ${card.website ? `<a href="${card.website}" target="_blank" rel="noopener noreferrer" class="action-btn website-btn">🌐 Visit</a>` : ''}
            <button onclick="saveContact()" class="action-btn save-btn">💾 Save Contact</button>
          </div>

          <div class="footer">
            Digital Business Card Hosted by Wolf Industries
          </div>
        </div>
      </div>

      <script>
        function saveContact() {
          // Generate vCard format
          const cardData = {
            name: '${card.name.replace(/'/g, "\\'")}',
            title: '${card.title || ''}',
            company: '${card.company || ''}',
            email: '${card.email || ''}',
            phone: '${card.phone || ''}',
            website: '${card.website || ''}'
            instagram: '${card.instagram || ''}',
            facebook: '${card.facebook || ''}'
          };

          // Create vCard (VCF format)
          let vcard = 'BEGIN:VCARD\\n';
          vcard += 'VERSION:3.0\\n';
          vcard += 'FN:' + cardData.name + '\\n';
          
          // Parse name for N field (Last;First)
          const nameParts = cardData.name.split(' ');
          const lastName = nameParts.length > 1 ? nameParts.pop() : '';
          const firstName = nameParts.join(' ');
          vcard += 'N:' + lastName + ';' + firstName + '\\n';
          
          if (cardData.title) {
            vcard += 'TITLE:' + cardData.title + '\\n';
          }
          if (cardData.company) {
            vcard += 'ORG:' + cardData.company + '\\n';
          }
          if (cardData.email) {
            vcard += 'EMAIL:' + cardData.email + '\\n';
          }
          if (cardData.phone) {
            vcard += 'TEL:' + cardData.phone + '\\n';
          }
          if (cardData.website) {
            vcard += 'URL:' + cardData.website + '\\n';
          }
          
          vcard += 'END:VCARD';

          // Create blob and download
          const blob = new Blob([vcard], { type: 'text/vcard' });
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = cardData.name.replace(/\\s+/g, '_') + '.vcf';
          document.body.appendChild(link);
          link.click();
          window.URL.revokeObjectURL(url);
          document.body.removeChild(link);
        }
      </script>
    </body>
    </html>
  `;
}

// 404 handler
app.use((req, res) => {
  res.status(404).send('Not found');
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
  console.log(`Server accessible from external networks at: http://<your-ip>:${PORT}`);
});
