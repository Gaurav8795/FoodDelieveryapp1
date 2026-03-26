# Zomato-like MERN Project

A complete full-stack food delivery application built with MERN (MongoDB, Express, React, Node.js) stack, similar to Zomato.

## 🎯 Features

- **User Authentication**: Register and login with JWT token-based authentication
- **Restaurant Listing**: Browse all restaurants with filters and search
- **Food Menu**: View restaurant menus and food items with details
- **Shopping Cart**: Add/remove items, manage quantities
- **Order Management**: Place orders and track order status
- **User Profile**: View order history and manage account
- **Responsive Design**: Mobile-friendly UI built with modern CSS

## 📁 Project Structure

```
recipe website/
├── server/                    # Backend - Node.js + Express
│   ├── src/
│   │   ├── models/           # MongoDB schemas (User, Restaurant, Food, Order)
│   │   ├── routes/           # API routes (auth, restaurants, food, orders, users)
│   │   ├── controllers/       # Route controllers (authController, etc.)
│   │   ├── middleware/        # Auth middleware
│   │   └── server.js         # Express server entry point
│   ├── .env.example
│   └── package.json
│
├── client/                    # Frontend - React
│   ├── public/               # Static files
│   ├── src/
│   │   ├── components/       # UI components (Navbar, RestaurantCard, FoodCard, Cart)
│   │   ├── pages/            # Page components (Home, Restaurant, Login, Register, Orders)
│   │   ├── context/          # React Context (AuthContext, CartContext)
│   │   ├── styles/           # CSS files
│   │   ├── App.js            # Main App component
│   │   └── index.js          # React entry point
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas cloud)

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (use `.env.example` as reference):
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/zomato
   PORT=5000
   JWT_SECRET=your_super_secret_jwt_key_here
   NODE_ENV=development
   ```

4. Start the backend server:
   ```bash
   npm start
   ```
   - Development mode with auto-reload: `npm run dev`
   - Server runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```
   - App opens on `http://localhost:3000`
   - The app is configured to proxy API calls to `http://localhost:5000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/search` - Search restaurants by query or city
- `GET /api/restaurants/:id` - Get restaurant by ID

### Food
- `GET /api/food/restaurant/:restaurantId` - Get food items by restaurant
- `GET /api/food/search` - Search food items by query or category
- `GET /api/food/:id` - Get food item by ID

### Orders (Protected Routes)
- `POST /api/orders` - Create a new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get specific order details
- `PUT /api/orders/:id` - Update order status

### Users (Protected Routes)
- `GET /api/users/profile` - Get user profile

## 🔐 Authentication

The app uses JWT (JSON Web Tokens) for authentication. The token is stored in localStorage and sent in the `Authorization` header for protected routes.

## 🎨 Tech Stack

### Backend
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **express-validator** - Input validation
- **CORS** - Cross-origin requests
- **dotenv** - Environment variables

### Frontend
- **React** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **React Context API** - State management
- **CSS3** - Styling

## 🧪 Sample Data

To test the application, you can add sample restaurants and food items to MongoDB:

```javascript
// Sample Restaurant
{
  "_id": ObjectId(),
  "name": "Pizza Palace",
  "description": "Authentic Italian pizzas",
  "rating": 4.5,
  "cuisines": ["Italian", "Pizza"],
  "address": "123 Main Street",
  "city": "New York",
  "deliveryTime": 30,
  "deliveryFee": 50,
  "minOrder": 200,
  "image": "url_to_image",
  "banner": "url_to_banner"
}

// Sample Food Item
{
  "_id": ObjectId(),
  "restaurantId": ObjectId("restaurant_id"),
  "name": "Margherita Pizza",
  "description": "Fresh mozzarella, tomatoes, basil",
  "price": 499,
  "category": "Pizza",
  "image": "url_to_image",
  "isVegetarian": true,
  "spiceLevel": "Mild",
  "rating": 4.8
}
```

## 📝 Environment Variables

### Backend (.env)
```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

## 🛠️ Development Tips

- Use `npm run dev` in server directory for auto-reload during development
- Browser DevTools React extension helps debug Context state
- Use MongoDB Compass or Atlas UI to manage database
- Check browser console for frontend errors
- Check server logs for backend errors

## 📱 Responsive Design

The UI is designed to work on all screen sizes:
- Desktop: Full grid layout with sidebar cart
- Tablet: Adapted grid with stacked components
- Mobile: Single column layout with optimized navigation

## 🔒 Security Notes

- Always keep JWT_SECRET safe and never commit .env files
- Passwords are hashed using bcryptjs
- Protected routes require valid JWT token
- Input validation on both client and server

## 🐛 Troubleshooting

### Backend won't start
- Check if MongoDB is running or connection string is correct
- Verify PORT is not already in use
- Check if all dependencies are installed

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check CORS is enabled in Express
- Verify proxy setting in client/package.json

### Database connection error
- Check MongoDB connection string in .env
- Verify MongoDB credentials
- Try connecting with MongoDB Compass first

## 📈 Future Enhancements

- Payment gateway integration (Stripe, Razorpay)
- Real-time order tracking with WebSockets
- Rating and reviews system
- Admin dashboard for restaurants
- Multi-language support
- Push notifications
- Order analytics and reporting

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a full-stack MERN learning project.

---

**Happy Coding! 🚀**
