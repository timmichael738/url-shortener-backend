const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Initialize environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const shorteningRoute = require('./routes/shorten_url');
const redirectionRoute = require('./routes/redirect_url');

// Database Connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => console.log('Database Connected...'))
  .catch(err => console.error('Database connection error:', err));

// Define Routes
app.use('/api/url', shorteningRoute);
app.use('/', redirectionRoute);
app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});