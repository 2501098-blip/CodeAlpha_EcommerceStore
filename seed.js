const mongoose = require('mongoose');
const Product  = require('./backend/models/Product');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected ✅');

    // Pehle sare products delete karo
    await Product.deleteMany();

    // Naye products add karo
    await Product.insertMany([
      {
        name: 'Laptop',
        description: 'Powerful laptop for students',
        price: 85000,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
        stock: 10
      },
      {
        name: 'Headphones',
        description: 'Wireless noise cancelling headphones',
        price: 3500,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        stock: 20
      },
      {
        name: 'T-Shirt',
        description: 'Cotton comfortable t-shirt',
        price: 800,
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
        stock: 50
      },
      {
        name: 'Sneakers',
        description: 'Stylish running sneakers',
        price: 5500,
        category: 'Footwear',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
        stock: 15
      },
      {
        name: 'Backpack',
        description: 'Spacious travel backpack',
        price: 2500,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        stock: 25
      },
      {
        name: 'Watch',
        description: 'Classic analog watch',
        price: 4500,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
        stock: 12
      }
    ]);

    console.log('Products add ho gaye! ✅');
    mongoose.disconnect();
  })
  .catch(err => console.log('Error:', err));