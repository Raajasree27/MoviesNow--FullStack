const router = require('express').Router();
const { Op } = require("sequelize");
const authMiddleware = require('../middlewares/authMiddleware');
const Theatre = require('../models/theatreModel');
const Show = require('../models/showModel');
const Movie = require('../models/movieModel');
const User = require('../models/userModel');

// ✅ Add Theatre
router.post('/add-theatre', authMiddleware, async (req, res) => {
  try {
    const newTheatre = await Theatre.create({
      ...req.body,
      ownerId: req.userId,
    });
    res.status(201).json({ success: true, message: 'Theatre added successfully', data: newTheatre });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ✅ Get all theatres (with owner)
router.get("/get-all-theatres", authMiddleware, async (req, res) => {
  try {
    const theatres = await Theatre.findAll({
      include: [{ model: User, as: 'owner', attributes: { exclude: ['password'] } }],
      order: [['createdAt', 'DESC']],
    });
    res.send({ success: true, message: "Theatres fetched successfully", data: theatres });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});

// ✅ Get all theatres by owner
router.post("/get-all-theatres-by-owner", authMiddleware, async (req, res) => {
  try {
    const theatres = await Theatre.findAll({
      where: { ownerId: req.userId },
      order: [['createdAt', 'DESC']],
    });
    res.send({ success: true, message: "Theatres fetched successfully", data: theatres });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});

// ✅ Update Theatre
router.post("/update-theatre", authMiddleware, async (req, res) => {
  try {
    const { theatreId, ...updateFields } = req.body;
    await Theatre.update(updateFields, { where: { id: theatreId } });
    res.send({ success: true, message: 'Theatre updated successfully' });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});

// ✅ Delete Theatre
router.post('/delete-theatre', authMiddleware, async (req, res) => {
  try {
    await Theatre.destroy({ where: { id: req.body.theatreId } });
    res.send({ success: true, message: 'Theatre deleted successfully' });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});

// ✅ Add a new show
router.post('/add-show', authMiddleware, async (req, res) => {
  try {
    console.log("Payload received in add-show:", req.body);

    // const {
    //   name,
    //   date,
    //   time,
    //   ticketPrice,
    //   totalSeats,
    //   movie,       // this is actually movieId from frontend
    //   theatre,     // this is theatreId from frontend
    // } = req.body;

    // const newShow = await Show.create({
    //   name,
    //   date,
    //   time,
    //   ticketPrice,
    //   totalSeats,
    //   movieId: movie,       // 🔁 correct key for Sequelize
    //   theatreId: theatre,   // 🔁 correct key for Sequelize
    //   bookedSeats: [],      // optional: defaults to []
    // });

    const {
  name,
  date,
  time,
  ticketPrice,
  totalSeats,
  movieId,
  theatreId,
} = req.body;

const newShow = await Show.create({
  name,
  date,
  time,
  ticketPrice,
  totalSeats,
  movieId,    // direct use
  theatreId,
  bookedSeats: [],
});


    res.send({ success: true, message: 'Show added successfully', data: newShow });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});


// ✅ Get all shows by theatre
router.post('/get-all-shows-by-theatre', authMiddleware, async (req, res) => {
  try {
    const shows = await Show.findAll({
      where: { theatreId: req.body.theatreId },
      include: [{ model: Movie }],
      order: [['createdAt', 'DESC']],
    });
    res.send({ success: true, message: 'Shows fetched successfully', data: shows });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});

// ✅ Delete a show
router.post('/delete-show', authMiddleware, async (req, res) => {
  try {
    await Show.destroy({ where: { id: req.body.showId } });
    res.send({ success: true, message: 'Show deleted successfully' });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});

// ✅ Get all unique theatres by movie
router.post("/get-all-theatres-by-movie", authMiddleware, async (req, res) => {
  try {
    const { movie, date } = req.body;
    const shows = await Show.findAll({
      where: {
        movieId: movie,
        date: date,
      },
      include: [Theatre, Movie],
      order: [['createdAt', 'DESC']],
    });

    const theatreMap = new Map();

    shows.forEach(show => {
      const theatre = show.Theatre;
      if (!theatreMap.has(theatre.id)) {
        theatreMap.set(theatre.id, {
          ...theatre.dataValues,
          shows: [show],
        });
      } else {
        theatreMap.get(theatre.id).shows.push(show);
      }
    });

    res.send({
      success: true,
      message: "Theatres fetched successfully",
      data: Array.from(theatreMap.values()),
    });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});

// ✅ Get show by ID
// router.post("/get-show-by-id", authMiddleware, async (req, res) => {
//   try {
//     console.log("Fetching Show by ID:", req.body.showId);
//     const show = await Show.findByPk(req.body.showId, {
//       include: [Movie, Theatre],
//     });
//     res.send({ success: true, message: "Show fetched successfully", data: show });
//   } catch (error) {
//     res.send({ success: false, message: error.message });
//   }
// });


router.post("/get-show-by-id", authMiddleware, async (req, res) => {
  try {
    const showId = Number(req.body.showId);
    if (!showId) {
      return res.send({ success: false, message: "Invalid show ID" });
    }

    // const show = await Show.findByPk(showId, {
    //   include: [Movie, Theatre],
    // });
   const show = await Show.findOne({
  where: { id: req.body.showId },
  include: [
    { model: Movie, as: "movie" },
    { model: Theatre, as: "theatre" },
  ],
});





    if (!show) {
      return res.send({ success: false, message: "Show not found" });
    }

    res.send({ success: true, message: "Show fetched successfully", data: show });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});


module.exports = router;
