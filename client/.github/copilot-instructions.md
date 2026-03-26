# Zomato-like MERN Project

This is a complete MERN (MongoDB, Express, React, Node.js) project with food delivery and restaurant discovery features.

## Project Structure

- **server/**: Node.js + Express backend with MongoDB
- **client/**: React frontend with responsive UI

## Setup Instructions

1. Install dependencies:
   ```
   cd server && npm install
   cd ../client && npm install
   ```

2. Create `.env` file in server directory with:
   - MONGODB_URI=your_mongodb_connection_string
   - PORT=5000
   - JWT_SECRET=your_jwt_secret

3. Start the project:
   - Backend: `cd server && npm start`
   - Frontend: `cd client && npm start`

## Features

- User authentication and authorization
- Restaurant listing and search
- Food menu management
- Shopping cart functionality
- Order management
- User profile and order history
