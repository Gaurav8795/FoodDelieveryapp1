import React from 'react';
import '../styles/RestaurantCard.css';

const RestaurantCard = ({ restaurant, onSelect }) => {
  return (
    <div className="restaurant-card" onClick={() => onSelect(restaurant._id)}>
      <img src={restaurant.image || 'https://via.placeholder.com/300'} alt={restaurant.name} />
      <h3>{restaurant.name}</h3>
      <p className="cuisines">{restaurant.cuisines?.join(', ') || 'Various'}</p>
      <div className="restaurant-info">
        <span className="rating">⭐ {restaurant.rating}</span>
        <span className="delivery-time">🕐 {restaurant.deliveryTime} mins</span>
        <span className="delivery-fee">₹{restaurant.deliveryFee}</span>
      </div>
    </div>
  );
};

export default RestaurantCard;
