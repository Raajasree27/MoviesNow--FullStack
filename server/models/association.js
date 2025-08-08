const User = require('./userModel');
const Theatre = require('./theatreModel');
const Show = require('./showModel');
const Booking = require('./bookingModel');
const Movie = require('./movieModel');

// USER — THEATRE
User.hasMany(Theatre, { foreignKey: 'ownerId', as: 'theatres' });
Theatre.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' });

// THEATRE — SHOW
Theatre.hasMany(Show, { foreignKey: 'theatreId' });
Show.belongsTo(Theatre, { foreignKey: 'theatreId' });

// MOVIE — SHOW
Movie.hasMany(Show, { foreignKey: 'movieId' });
Show.belongsTo(Movie, { foreignKey: 'movieId' });

// SHOW — BOOKING
Show.hasMany(Booking, { foreignKey: 'showId' });
Booking.belongsTo(Show, { foreignKey: 'showId' });

// USER — BOOKING
User.hasMany(Booking, { foreignKey: 'userId' });
Booking.belongsTo(User, { foreignKey: 'userId' });


Show.belongsTo(Movie, { foreignKey: 'movieId', as: 'movie' });
Show.belongsTo(Theatre, { foreignKey: 'theatreId', as: 'theatre' });


module.exports = {
  User,
  Theatre,
  Show,
  Booking,
  Movie
};
