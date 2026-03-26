const express = require('express');
const foodController = require('../controllers/foodController');

const router = express.Router();

router.get('/restaurant/:restaurantId', foodController.getFoodByRestaurant);
router.get('/search', foodController.searchFood);
router.get('/:id', foodController.getFoodById);

module.exports = router;
