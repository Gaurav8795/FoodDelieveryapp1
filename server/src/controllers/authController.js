const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');

exports.register = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, password } = req.body;

  try {
    // Check if user already exists
    let user = global.mockData.users.find((u) => u.email === email);
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create new user
    user = {
      _id: Date.now().toString(),
      name,
      email,
      password, // In production, hash this
      createdAt: new Date(),
    };
    global.mockData.users.push(user);

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', {
      expiresIn: '7d',
    });

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  try {
    const user = global.mockData.users.find((u) => u.email === email && u.password === password);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', {
      expiresIn: '7d',
    });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
