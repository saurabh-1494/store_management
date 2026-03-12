const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const productRoutes = require('./routes/productRoutes');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/products', productRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Store Management API is running',
    version: '1.0.0',
    endpoints: {
      addProduct: 'POST /products',
      getAllProducts: 'GET /products',
      getProductById: 'GET /products/:id',
      updateProduct: 'PUT /products/:id',
      deleteProduct: 'DELETE /products/:id',
      searchByName: 'GET /products/search?name=xyz',
      filterByCategory: 'GET /products/category?cat=xyz',
    },
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected successfully');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
