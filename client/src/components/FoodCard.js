import React from 'react';
import '../styles/FoodCard.css';

const FoodCard = ({ food, onAddToCart }) => {
  return (
    <div className="food-card">
      <img src={food.image || 'https://via.placeholder.com/200'} alt={food.name} />
      <h4>{food.name}</h4>
      <p className="description">{food.description}</p>
      <div className="food-info">
        <span className="price">₹{food.price}</span>
        <span className="category">{food.category}</span>
      </div>
      <button className="add-btn" onClick={() => onAddToCart(food)}>
        Add to Cart
      </button>
    </div>
  );
};

export default FoodCard;
