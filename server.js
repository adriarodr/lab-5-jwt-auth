const express = require('express');
const app = express();

// Load environment variables
require('dotenv').config();

const PORT = process.env.PORT;

// Routes
const authRoutes = require('./routes/authRoutes');
const protectedRoutes = require('./routes/protectedRoutes');

// Use JSON middle
app.use(express.json());

// Connect the authentication routes
app.use('/api/auth', authRoutes);

// Connect the protected routes
app.use('/api/protected', protectedRoutes);

// Test Route
app.get('/', (req, res) => {
  res.send('Lab 5 Authentication and Protected Routes is running');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/`);
});
