
//sequel
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db'); // your Sequelize instance
const User = require('./userModel');       // to define foreign key

const Theatre = sequelize.define('Theatre', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  address: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  phone: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },

  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  timestamps: true,
  tableName: 'theatres',
});


module.exports = Theatre;