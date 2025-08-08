// //sequelize
// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/db');
// const Movie = require('./movieModel');
// const Theatre = require('./theatreModel');

// const Show = sequelize.define('Show', {
//   name: {
//     type: DataTypes.STRING,
//     allowNull: false,
//   },
//   date: {
//     type: DataTypes.DATEONLY,
//     allowNull: false,
//   },
//   time: {
//     type: DataTypes.STRING,
//     allowNull: false,
//   },
//   movieId: {
//     type: DataTypes.INTEGER,
//     allowNull: false,
//     references: {
//     model: 'Movies',
//     key: 'id',
//   },
//   },
//   theatreId: {
//     type: DataTypes.INTEGER,
//     allowNull: false,
//     references: {
//     model: 'Theatres',
//     key: 'id',
//   },
//   },
//   ticketPrice: {
//     type: DataTypes.INTEGER,
//     allowNull: false,
//   },
//   totalSeats: {
//     type: DataTypes.INTEGER,
//     allowNull: false,
//   },
//   bookedSeats: {
//     type: DataTypes.ARRAY(DataTypes.INTEGER),
//     allowNull: false,
//     defaultValue: [],
//   },
// }, {
//   timestamps: true,
//   tableName: 'shows',
// });



// module.exports = Show;





const { DataTypes } = require('sequelize');
const sequelize = require('../config/db'); // ✅ Fix for your error
const Movie = require('./movieModel');
const Theatre = require('./theatreModel');

const Show = sequelize.define('Show', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  time: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  movieId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Movie, // ✅ using model object avoids case issues
      key: 'id',
    },
  },
  theatreId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Theatre, // ✅ also safe
      key: 'id',
    },
  },
  ticketPrice: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  totalSeats: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  bookedSeats: {
    type: DataTypes.ARRAY(DataTypes.INTEGER),
    allowNull: false,
    defaultValue: [],
  },
}, {
  timestamps: true,
  tableName: 'shows',
});

module.exports = Show;
