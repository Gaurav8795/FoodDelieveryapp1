const mongoose = require('mongoose');

const RestaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: String,
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  cuisines: [String],
  address: String,
  city: String,
  deliveryTime: {
    type: Number,
    default: 30,
  },
  deliveryFee: {
    type: Number,
    default: 0,
  },
  minOrder: {
    type: Number,
    default: 0,
  },
  image: String,
  banner: String,
  isOpen: {
    type: Boolean,
    default: true,
  },
  operatingHours: {
    open: String,
    close: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Restaurant', RestaurantSchema);
