require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');

// Import all models (so they're registered before associations)
require('./models/userModel');
require('./models/theatreModel');
require('./models/movieModel');
require('./models/showModel');
require('./models/bookingModel');

// Setup associations after all models are defined
require('./models/association');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

// Routes
app.use('/api/users', require('./routes/usersRoute'));
app.use('/api/theatres', require('./routes/theatreRoute'));
app.use('/api/movies', require('./routes/moviesRoute'));
app.use('/api/bookings', require('./routes/bookingsRouter'));

// Health check route
app.get('/', (req, res) => {
  res.send('Server is running!');
});

// Start server
async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully.');

    await sequelize.sync({ }); // Auto-update DB (use with caution in prod)
    console.log('Models synchronized.');

    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to start the server:', error);
  }
}

startServer();


