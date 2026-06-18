const express = require('express');
const router = express.Router();

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// In-memory array
let users = [];

// Registration Route
router.post('/register', (req, res) => {
  const { name, email, password } = req.body;

  // Check if all fields are included
  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: 'Name, email, and password are required' });
  }

  // Checks whether email is already registered
  const user = users.find((user) => user.email === email);

  if (user) {
    return res.status(400).json({ message: 'Account already exists' });
  }

  // Hash the password
  const hash = bcrypt.hashSync(password, 10);

  // Stores the new user
  const newUser = {
    id: users.length ? users[users.length - 1].id + 1 : 1,
    name,
    email,
    hash,
  };
  users.push(newUser);

  // Generate a JWT token
  const { id } = newUser;
  const jwtToken = jwt.sign(
    {
      id: id,
      email: email,
    },
    process.env.JWT_SECRET,
    { expiresIn: '1h' },
  );

  // Return success message with JWT token
  res.status(201).json({
    message: 'User registered successfully',
    user: {
      id: id,
      name: name,
      email: email,
    },
    token: jwtToken,
  });
});

// Login Route
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Check if all fields are included
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  // Check whether the user exists
  const user = users.find((user) => user.email === email);

  if (!user) {
    return res
      .status(400)
      .json({ message: 'Account with that email does not exist' });
  }

  // Compare the entered password with stored hashed password
  const { id, name, hash } = user;

  // Return an error message if login fails
  if (!bcrypt.compareSync(password, hash)) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  // Return a JWT token if login is successful
  const jwtToken = jwt.sign(
    {
      id: id,
      email: email,
    },
    process.env.JWT_SECRET,
    { expiresIn: '1h' },
  );

  // Return success message with JWT token
  res.json({
    message: 'Login successful',
    user: {
      id: id,
      name: name,
      email: email,
    },
    token: jwtToken,
  });
});

module.exports = router;
