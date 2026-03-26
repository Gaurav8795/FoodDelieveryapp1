import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Restaurant from './pages/Restaurant';
import Login from './pages/Login';
import Register from './pages/Register';
import Orders from './pages/Orders';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedRestaurantId, setSelectedRestaurantId] = useState(null);

  const handleNavClick = (page) => {
    setCurrentPage(page);
    setSelectedRestaurantId(null);
  };

  const handleSelectRestaurant = (restaurantId) => {
    setSelectedRestaurantId(restaurantId);
    setCurrentPage('restaurant-detail');
  };

  const handleBackFromRestaurant = () => {
    setCurrentPage('home');
    setSelectedRestaurantId(null);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onSelectRestaurant={handleSelectRestaurant} />;
      case 'restaurant-detail':
        return (
          <Restaurant
            restaurantId={selectedRestaurantId}
            onBack={handleBackFromRestaurant}
          />
        );
      case 'login':
        return (
          <Login
            onLoginSuccess={() => handleNavClick('home')}
            onSwitchToRegister={() => handleNavClick('register')}
          />
        );
      case 'register':
        return (
          <Register
            onRegisterSuccess={() => handleNavClick('home')}
            onSwitchToLogin={() => handleNavClick('login')}
          />
        );
      case 'orders':
        return <Orders />;
      default:
        return <Home onSelectRestaurant={handleSelectRestaurant} />;
    }
  };

  return (
    <AuthProvider>
      <CartProvider>
        <div className="App">
          <Navbar onNavClick={handleNavClick} />
          <main className="main-content">
            {renderPage()}
          </main>
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
