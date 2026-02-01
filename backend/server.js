require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Customer = require('./models/Customer');
const Seller = require('./models/Seller');
const Product = require('./models/Product');
const Category = require('./models/Category');
const Bill = require('./models/Bill');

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

// Sync Sellers
app.post('/sync/sellers', async (req, res) => {
  try {
    const { organization, items } = req.body;
    
    if (!organization || !items) {
      return res.status(400).json({ error: 'Organization and items are required' });
    }

    const bulkOps = items.map(seller => ({
      updateOne: {
        filter: { id: seller.id, organization },
        update: { $set: seller },
        upsert: true
      }
    }));

    const result = await Seller.bulkWrite(bulkOps);
    
    res.json({ 
      success: true, 
      message: 'Sellers synced successfully',
      upserted: result.upsertedCount,
      modified: result.modifiedCount,
      total: items.length
    });
  } catch (error) {
    console.error('Sync sellers error:', error);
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

// Sync Bills
app.post('/sync/bills', async (req, res) => {
  try {
    const { organization, items } = req.body;
    
    if (!organization || !items) {
      return res.status(400).json({ error: 'Organization and items are required' });
    }

    const bulkOps = items.map(bill => ({
      updateOne: {
        filter: { id: bill.id, organization },
        update: { $set: bill },
        upsert: true
      }
    }));

    const result = await Bill.bulkWrite(bulkOps);
    
    res.json({ 
      success: true, 
      message: 'Bills synced successfully',
      upserted: result.upsertedCount,
      modified: result.modifiedCount,
      total: items.length
    });
  } catch (error) {
    console.error('Sync bills error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all data for an organization (useful for pulling from server)
app.get('/data/:organization', async (req, res) => {
  try {
    const { organization } = req.params;
    const { since } = req.query; // Optional: only get items updated after this timestamp
    
    const query = { organization };
    if (since) {
      query.updatedAt = { $gt: since };
    }
    
    const [customers, sellers, products, categories, bills] = await Promise.all([
      Customer.find(query).lean(),
      Seller.find(query).lean(),
      Product.find(query).lean(),
      Category.find(query).lean(),
      Bill.find(query).lean()
    ]);

    res.json({
      success: true,
      data: {
        customers,
        sellers,
        products,
        categories,
        bills
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Get data error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Delete endpoints for sync service
app.post('/delete/customer', async (req, res) => {
  try {
    const { organization, items } = req.body;
    
    if (!organization || !items) {
      return res.status(400).json({ error: 'Organization and items are required' });
    }

    const ids = items.map(item => item.id);
    const result = await Customer.deleteMany({ id: { $in: ids }, organization });
    
    res.json({ 
      success: true, 
      message: 'Customers deleted successfully',
      deleted: result.deletedCount
    });
  } catch (error) {
    console.error('Delete customer error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/delete/seller', async (req, res) => {
  try {
    const { organization, items } = req.body;
    
    if (!organization || !items) {
      return res.status(400).json({ error: 'Organization and items are required' });
    }

    const ids = items.map(item => item.id);
    const result = await Seller.deleteMany({ id: { $in: ids }, organization });
    
    res.json({ 
      success: true, 
      message: 'Sellers deleted successfully',
      deleted: result.deletedCount
    });
  } catch (error) {
    console.error('Delete seller error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/delete/product', async (req, res) => {
  try {
    const { organization, items } = req.body;
    
    if (!organization || !items) {
      return res.status(400).json({ error: 'Organization and items are required' });
    }

    const ids = items.map(item => item.id);
    const result = await Product.deleteMany({ id: { $in: ids }, organization });
    
    res.json({ 
      success: true, 
      message: 'Products deleted successfully',
      deleted: result.deletedCount
    });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/delete/category', async (req, res) => {
  try {
    const { organization, items } = req.body;
    
    if (!organization || !items) {
      return res.status(400).json({ error: 'Organization and items are required' });
    }

    const ids = items.map(item => item.id);
    const result = await Category.deleteMany({ id: { $in: ids }, organization });
    
    res.json({ 
      success: true, 
      message: 'Categories deleted successfully',
      deleted: result.deletedCount
    });
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/delete/bill', async (req, res) => {
  try {
    const { organization, items } = req.body;
    
    if (!organization || !items) {
      return res.status(400).json({ error: 'Organization and items are required' });
    }

    const ids = items.map(item => item.id);
    const result = await Bill.deleteMany({ id: { $in: ids }, organization });
    
    res.json({ 
      success: true, 
      message: 'Bills deleted successfully',
      deleted: result.deletedCount
    });
  } catch (error) {
    console.error('Delete bill error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Sync status endpoint - get sync metadata
app.get('/sync/status/:organization', async (req, res) => {
  try {
    const { organization } = req.params;
    
    const [customerCount, sellerCount, productCount, categoryCount, billCount] = await Promise.all([
      Customer.countDocuments({ organization }),
      Seller.countDocuments({ organization }),
      Product.countDocuments({ organization }),
      Category.countDocuments({ organization }),
      Bill.countDocuments({ organization })
    ]);

    res.json({
      success: true,
      organization,
      counts: {
        customers: customerCount,
        sellers: sellerCount,
        products: productCount,
        categories: categoryCount,
        bills: billCount
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Sync status error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📱 For Android emulator: http://10.0.2.2:${PORT}`);
});
