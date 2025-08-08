// const { Sequelize } = require('sequelize');

// const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
//     host: process.env.DB_HOST,
//     port: process.env.DB_PORT,
//     dialect: process.env.DB_DIALECT,
// });

// sequelize.authenticate()
//     .then(() => console.log('PostgreSQL connected successfully'))
//     .catch(err => console.error('Connection failed:', err));

// module.exports = sequelize;



require('dotenv').config(); // Always at top


const { Sequelize } = require('sequelize');

console.log('Dialect:', process.env.DB_DIALECT); // Debug check

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DB_DIALECT, // Should print 'postgres'
  }
);

module.exports = sequelize;
