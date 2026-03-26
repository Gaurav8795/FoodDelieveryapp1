exports.getFoodByRestaurant = (req, res) => {
  try {
    const food = global.mockData.foods.filter(
      (f) => f.restaurantId === req.params.restaurantId
    );
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getFoodById = (req, res) => {
  try {
    const food = global.mockData.foods.find((f) => f._id === req.params.id);
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.searchFood = (req, res) => {
  try {
    const { query, category } = req.query;
    let results = global.mockData.foods;

    if (query) {
      results = results.filter((f) =>
        f.name.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (category) {
      results = results.filter(
        (f) => f.category.toLowerCase() === category.toLowerCase()
      );
    }

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
