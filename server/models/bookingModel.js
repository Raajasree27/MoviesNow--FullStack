
const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = require("./userModel");
const Show = require("./showModel");

const Booking = sequelize.define("Booking", {
  showId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  seats: {
    type: DataTypes.ARRAY(DataTypes.INTEGER),
    allowNull: false,
  },
  transactionId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  timestamps: true,
  tableName: "bookings",
});

module.exports = Booking;
