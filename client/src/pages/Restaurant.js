import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import FoodCard from '../components/FoodCard';
import Cart from '../components/Cart';
import { CartContext } from '../context/CartContext';
import '../styles/Restaurant.css';

const Restaurant = ({ restaurantId, onBack }) => {
  const [restaurant, setRestaurant] = useState(null);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetchRestaurantData();
  }, [restaurantId]);

  const fetchRestaurantData = async () => {
    try {
      setLoading(true);
      const [restaurantRes, foodRes] = await Promise.all([
        axios.get(`/api/restaurants/${restaurantId}`),
        axios.get(`/api/food/restaurant/${restaurantId}`),
      ]);
      setRestaurant(restaurantRes.data);
      setFoods(foodRes.data);
    } catch (error) {
      console.error('Error fetching restaurant data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (food) => {
    addToCart(food);
    alert(`${food.name} added to cart!`);
  };

  if (loading) return <p>Loading...</p>;
  if (!restaurant) return <p>Restaurant not found</p>;

  return (
    <div className="restaurant-detail">
      <button onClick={onBack} className="back-btn">
        ← Back
      </button>
      <div className="restaurant-header">
        <img
          src={restaurant.banner || 'https://via.placeholder.com/600'}
          alt={restaurant.name}
        />
        <div className="restaurant-info">
          <h1>{restaurant.name}</h1>
          <p>{restaurant.description}</p>
          <p>⭐ {restaurant.rating} | 🕐 {restaurant.deliveryTime} mins</p>
        </div>
      </div>

      <div className="restaurant-content">
        <div className="menu">
          <h2>Menu</h2>
          <div className="food-grid">
            {foods.map((food) => (
              <FoodCard
                key={food._id}
                food={food}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </div>
        <div className="sidebar">
          <Cart onCheckout={() => alert('Proceeding to checkout...')} />
        </div>
      </div>
    </div>
  );
};

export default Restaurant;
