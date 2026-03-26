exports.getAllRestaurants = (req, res) => {
  try {
    res.json(global.mockData.restaurants);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getRestaurantById = (req, res) => {
  try {
    const restaurant = global.mockData.restaurants.find((r) => r._id === req.params.id);
    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }
    res.json(restaurant);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.searchRestaurants = (req, res) => {
  try {
    const { query, city } = req.query;
    let results = global.mockData.restaurants;

    if (query) {
      results = results.filter(
        (r) =>
          r.name.toLowerCase().includes(query.toLowerCase()) ||
          r.cuisines.some((c) => c.toLowerCase().includes(query.toLowerCase()))
      );
    }

    if (city) {
      results = results.filter((r) => r.city.toLowerCase() === city.toLowerCase());
    }

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
