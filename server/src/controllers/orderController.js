exports.createOrder = (req, res) => {
  try {
    const { restaurantId, items, totalPrice, deliveryAddress, phoneNumber, specialInstructions } = req.body;

    const order = {
      _id: Date.now().toString(),
      userId: req.userId,
      restaurantId,
      items,
      totalPrice,
      deliveryAddress,
      phoneNumber,
      specialInstructions,
      orderStatus: 'Pending',
      paymentStatus: 'Pending',
      estimatedDeliveryTime: new Date(Date.now() + 30 * 60000),
      createdAt: new Date(),
    };

    global.mockData.orders.push(order);
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getUserOrders = (req, res) => {
  try {
    const orders = global.mockData.orders
      .filter((o) => o.userId === req.userId)
      .map((o) => ({
        ...o,
        restaurantId: global.mockData.restaurants.find((r) => r._id === o.restaurantId),
      }));
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getOrderById = (req, res) => {
  try {
    const order = global.mockData.orders.find((o) => o._id === req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.updateOrderStatus = (req, res) => {
  try {
    const { status } = req.body;
    const order = global.mockData.orders.find((o) => o._id === req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    order.orderStatus = status;
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
