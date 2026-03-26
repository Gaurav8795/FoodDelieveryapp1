const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store (mock database)
global.mockData = {
  users: [],
  restaurants: [
    {
      _id: '1',
      name: 'Pizza Palace',
      description: 'Authentic Italian pizzas and pasta',
      rating: 4.5,
      cuisines: ['Italian', 'Pizza'],
      address: '123 Main Street',
      city: 'New York',
      deliveryTime: 30,
      deliveryFee: 50,
      minOrder: 200,
      image: 'https://via.placeholder.com/300?text=Pizza+Palace',
      banner: 'https://via.placeholder.com/600?text=Pizza+Palace+Banner',
      isOpen: true,
    },
    {
      _id: '2',
      name: 'Burger Hub',
      description: 'Juicy burgers and fast food',
      rating: 4.2,
      cuisines: ['American', 'Burgers'],
      address: '456 Oak Avenue',
      city: 'New York',
      deliveryTime: 25,
      deliveryFee: 40,
      minOrder: 150,
      image: 'https://via.placeholder.com/300?text=Burger+Hub',
      banner: 'https://via.placeholder.com/600?text=Burger+Hub+Banner',
      isOpen: true,
    },
    {
      _id: '3',
      name: 'Curry House',
      description: 'Authentic Indian cuisine',
      rating: 4.7,
      cuisines: ['Indian', 'Curry'],
      address: '789 Elm Road',
      city: 'New York',
      deliveryTime: 35,
      deliveryFee: 60,
      minOrder: 250,
      image: 'https://via.placeholder.com/300?text=Curry+House',
      banner: 'https://via.placeholder.com/600?text=Curry+House+Banner',
      isOpen: true,
    },
  ],
  foods: [
    {
      _id: 'f1',
      restaurantId: '1',
      name: 'Margherita Pizza',
      description: 'Fresh mozzarella, tomatoes, basil',
      price: 499,
      category: 'Pizza',
      image: 'https://via.placeholder.com/200?text=Margherita',
      isVegetarian: true,
      spiceLevel: 'Mild',
      rating: 4.8,
      isAvailable: true,
    },
    {
      _id: 'f2',
      restaurantId: '1',
      name: 'Pepperoni Pizza',
      description: 'Classic pepperoni with cheese',
      price: 599,
      category: 'Pizza',
      image: 'https://via.placeholder.com/200?text=Pepperoni',
      isVegetarian: false,
      spiceLevel: 'Medium',
      rating: 4.6,
      isAvailable: true,
    },
    {
      _id: 'f3',
      restaurantId: '2',
      name: 'Classic Burger',
      description: 'Beef patty with cheese and lettuce',
      price: 349,
      category: 'Burger',
      image: 'https://via.placeholder.com/200?text=Burger',
      isVegetarian: false,
      spiceLevel: 'Mild',
      rating: 4.4,
      isAvailable: true,
    },
    {
      _id: 'f4',
      restaurantId: '2',
      name: 'Veggie Burger',
      description: 'Plant-based patty with fresh veggies',
      price: 299,
      category: 'Burger',
      image: 'https://via.placeholder.com/200?text=Veggie+Burger',
      isVegetarian: true,
      spiceLevel: 'Mild',
      rating: 4.3,
      isAvailable: true,
    },
    {
      _id: 'f5',
      restaurantId: '3',
      name: 'Chicken Tikka Masala',
      description: 'Tender chicken in creamy tomato sauce',
      price: 599,
      category: 'Curry',
      image: 'https://via.placeholder.com/200?text=Tikka+Masala',
      isVegetarian: false,
      spiceLevel: 'Medium',
      rating: 4.9,
      isAvailable: true,
    },
    {
      _id: 'f6',
      restaurantId: '3',
      name: 'Paneer Butter Masala',
      description: 'Cottage cheese in rich butter sauce',
      price: 499,
      category: 'Curry',
      image: 'https://via.placeholder.com/200?text=Paneer+Masala',
      isVegetarian: true,
      spiceLevel: 'Medium',
      rating: 4.7,
      isAvailable: true,
    },
  ],
  orders: [],
};

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/restaurants', require('./routes/restaurantRoutes'));
app.use('/api/food', require('./routes/foodRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running (Mock Data Mode - No Database)' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📝 Mock data loaded: ${global.mockData.restaurants.length} restaurants, ${global.mockData.foods.length} food items`);
  console.log(`🔗 Backend API: http://localhost:${PORT}`);
});

module.exports = app;
