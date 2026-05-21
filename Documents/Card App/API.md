# API Documentation

## Overview

The Digital Business Cards application provides a REST API for card viewing and scan tracking. All responses are JSON-formatted.

## Base URL
localhost:5000
**Development:** `https://card-o7fw3u1n9-dylan-oosthuysen-s-projects.vercel.app`
**Production:** `https://your-app.vercel.app`

## Endpoints

### 1. Get Card Data

Retrieves card information by card URL.

```http
GET /api/card/:cardUrl
```

**Parameters:**
- `cardUrl` (path) - The card identifier (e.g., `card-a1b2c3d4`)

**Response:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "John Doe",
  "title": "CEO",
  "company": "Acme Corp",
  "email": "john@acme.com",
  "phone": "+1 (555) 123-4567",
  "website": "https://acme.com",
  "instagram": "https://instagram.com/johndoe",
  "facebook": "https://facebook.com/johndoe",
  "background_color": "#ffffff",
  "logo_url": "https://example.com/logo.png",
  "card_url": "card-a1b2c3d4",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T10:30:00Z"
}
```

**Status Codes:**
- `200` - Card found and scan count incremented
- `404` - Card not found
- `500` - Server error

**Example:**
```bash
curl https://card-o7fw3u1n9-dylan-oosthuysen-s-projects.vercel.app

```

---

### 2. Get Scan Statistics

Retrieves the number of times a card has been scanned.

```http
GET /api/card/:cardId/scans
```

**Parameters:**
- `cardId` (path) - The card's unique ID (UUID)

**Response:**
```json
{
  "scans": 42
}
```

**Status Codes:**
- `200` - Success
- `500` - Server error

**Example:**
```bash
curl https://card-o7fw3u1n9-dylan-oosthuysen-s-projects.vercel.app
```

---

### 3. View Card as HTML

Serves a card as a styled HTML page. This endpoint is used when QR codes are scanned.

```http
GET /card/:cardUrl
```

**Parameters:**
- `cardUrl` (path) - The card identifier

**Response:**
- HTML page with card details, styled mobile-responsive design
- Automatically increments scan count
- Displays "Digital Business Card Hosted by Wolf Industries"
- Shows scan count
- Includes action buttons for email, phone, and website

**Status Codes:**
- `200` - Card found and displayed
- `404` - Card not found
- `500` - Server error

**Example:**
```bash
curl https://card-o7fw3u1n9-dylan-oosthuysen-s-projects.vercel.app
```

---

### 4. Health Check

Check if the server is running.

```http
GET /api/health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

**Status Codes:**
- `200` - Server is healthy

**Example:**
```bash
curl https://card-o7fw3u1n9-dylan-oosthuysen-s-projects.vercel.app/api/health
```

---

## Data Types

### Card Object

All card fields in responses:

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique UUID identifier |
| `name` | string | Person's full name |
| `title` | string | Job title or position |
| `company` | string | Company or organization name |
| `email` | string | Email address |
| `phone` | string | Phone number |
| `website` | string | Website URL |
| `instagram` | string | Instagram URL |
| `facebook` | string | Facebook URL |
| `background_color` | string | Hex color code (e.g., #ffffff) |
| `logo_url` | string | URL to company logo image |
| `card_url` | string | Short unique URL identifier |
| `created_at` | string | ISO 8601 timestamp |
| `updated_at` | string | ISO 8601 timestamp |

---

## Error Handling

All error responses follow this format:

```json
{
  "error": "Descriptive error message"
}
```

**Common Errors:**

- `404 - Card not found` - The card URL doesn't exist
- `500 - Server error` - Internal server error

---

## Rate Limiting

There are currently no rate limits, but we recommend implementing them in production using middleware like `express-rate-limit`.

Example:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

---

## CORS

CORS is enabled for all origins in development. For production, restrict origins:

```javascript
const cors = require('cors');

app.use(cors({
  origin: 'https://yourdomain.com'
}));
```

---

## Authentication

Currently, the API is unauthenticated for public card viewing. For future admin endpoints, implement authentication:

```javascript
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};
```

---

## Examples

### JavaScript/Node.js

```javascript
const axios = require('axios');

const cardUrl = 'card-a1b2c3d4';
const baseUrl = 'https://card-o7fw3u1n9-dylan-oosthuysen-s-projects.vercel.app';

// Get card data
const cardData = await axios.get(`${baseUrl}/api/card/${cardUrl}`);
console.log(cardData.data);

// Get scan count
const scans = await axios.get(`${baseUrl}/api/card/${cardData.data.id}/scans`);
console.log(`Card has been scanned ${scans.data.scans} times`);
```

### cURL

```bash
# Get card data
curl https://card-o7fw3u1n9-dylan-oosthuysen-s-projects.vercel.app

# Get scan count
curl https://card-o7fw3u1n9-dylan-oosthuysen-s-projects.vercel.app

# View card as HTML
curl https://card-o7fw3u1n9-dylan-oosthuysen-s-projects.vercel.app
```

### Python

```python
import requests

base_url = 'https://card-o7fw3u1n9-dylan-oosthuysen-s-projects.vercel.app'
card_url = 'card-9b00a0cd'

# Get card data
response = requests.get(f'{base_url}/api/card/{card_url}')
card = response.json()
print(card['name'])

# Get scan count
scans = requests.get(f'{base_url}/api/card/{card["id"]}/scans')
print(f"Scanned {scans.json()['scans']} times")
```

---

## Future Enhancements

Potential API additions:

- `POST /api/cards` - Create a new card
- `PUT /api/card/:cardId` - Update a card
- `DELETE /api/card/:cardId` - Delete a card
- `GET /api/cards` - List all cards (with pagination)
- `GET /api/stats` - Get overall statistics
- `POST /api/auth/login` - User authentication

---

## Support

For issues or feature requests related to the API, please create an issue in the repository.
