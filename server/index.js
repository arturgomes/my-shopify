import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { shopifyApi, LATEST_API_VERSION } from '@shopify/shopify-api';
import '@shopify/shopify-api/adapters/node';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Shopify API
const shopify = shopifyApi({
  apiKey: process.env.SHOPIFY_API_KEY,
  apiSecretKey: process.env.SHOPIFY_API_SECRET,
  scopes: process.env.SHOPIFY_SCOPES?.split(',') || ['read_products'],
  hostName: process.env.SHOPIFY_HOST || 'localhost:3000',
  apiVersion: LATEST_API_VERSION,
  isEmbeddedApp: true,
});

// Store for active sessions (in production, use a database)
const sessions = new Map();

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Get products endpoint
app.get('/api/products', async (req, res) => {
  try {
    const shop = req.query.shop || process.env.SHOPIFY_SHOP;

    if (!shop) {
      return res.status(400).json({ error: 'Shop parameter is required' });
    }

    // In a real app, you'd get the session from your database
    const session = sessions.get(shop);

    if (!session) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const client = new shopify.clients.Rest({ session });
    const products = await client.get({
      path: 'products',
      query: { limit: 50 }
    });

    res.json(products.body);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({
      error: 'Failed to fetch products',
      message: error.message
    });
  }
});

// Mock authentication for development (replace with proper OAuth in production)
app.get('/api/auth', async (req, res) => {
  const shop = req.query.shop || process.env.SHOPIFY_SHOP;

  if (!shop) {
    return res.status(400).json({ error: 'Shop parameter is required' });
  }

  // Create a mock session for development
  const session = {
    id: `offline_${shop}`,
    shop,
    accessToken: process.env.SHOPIFY_ACCESS_TOKEN,
    isOnline: false,
  };

  sessions.set(shop, session);

  res.json({ success: true, shop });
});

// Serve static files from the React app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static('client/dist'));

  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Backend API available at http://localhost:${PORT}/api`);
});
