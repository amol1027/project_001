require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Customer = require('./models/Customer');
const Product = require('./models/Product');
const Category = require('./models/Category');

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Vin Agency Backend API',
    status: 'running',
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// Sync Customers
app.post('/sync/customers', async (req, res) => {
  try {
    const { organization, items } = req.body;
    
    if (!organization || !items) {
      return res.status(400).json({ error: 'Organization and items are required' });
    }

    // Use bulkWrite for efficient upserts
    const bulkOps = items.map(customer => ({
      updateOne: {
        filter: { id: customer.id, organization },
        update: { $set: customer },
        upsert: true
      }
    }));

    const result = await Customer.bulkWrite(bulkOps);
    
    res.json({ 
      success: true, 
      message: 'Customers synced successfully',
      upserted: result.upsertedCount,
      modified: result.modifiedCount,
      total: items.length
    });
  } catch (error) {
    console.error('Sync customers error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Sync Products
app.post('/sync/products', async (req, res) => {
  try {
    const { organization, items } = req.body;
    
    if (!organization || !items) {
      return res.status(400).json({ error: 'Organization and items are required' });
    }

    const bulkOps = items.map(product => ({
      updateOne: {
        filter: { id: product.id, organization },
        update: { $set: product },
        upsert: true
      }
    }));

    const result = await Product.bulkWrite(bulkOps);
    
    res.json({ 
      success: true, 
      message: 'Products synced successfully',
      upserted: result.upsertedCount,
      modified: result.modifiedCount,
      total: items.length
    });
  } catch (error) {
    console.error('Sync products error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Sync Categories
app.post('/sync/categories', async (req, res) => {
  try {
    const { organization, items } = req.body;
    
    if (!organization || !items) {
      return res.status(400).json({ error: 'Organization and items are required' });
    }

    const bulkOps = items.map(category => ({
      updateOne: {
        filter: { id: category.id, organization },
        update: { $set: category },
        upsert: true
      }
    }));

    const result = await Category.bulkWrite(bulkOps);
    
    res.json({ 
      success: true, 
      message: 'Categories synced successfully',
      upserted: result.upsertedCount,
      modified: result.modifiedCount,
      total: items.length
    });
  } catch (error) {
    console.error('Sync categories error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all data for an organization (useful for pulling from server)
app.get('/data/:organization', async (req, res) => {
  try {
    const { organization } = req.params;
    
    const [customers, products, categories] = await Promise.all([
      Customer.find({ organization }),
      Product.find({ organization }),
      Category.find({ organization })
    ]);

    res.json({
      success: true,
      data: {
        customers,
        products,
        categories
      }
    });
  } catch (error) {
    console.error('Get data error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📱 For Android emulator: http://10.0.2.2:${PORT}`);
});
