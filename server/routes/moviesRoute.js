
//sequel
const router = require("express").Router();
const Movie = require("../models/movieModel");
const authMiddleware = require("../middlewares/authMiddleware");

// ✅ Add a movie
router.post("/add-movie", authMiddleware, async (req, res) => {
  try {
    const newMovie = await Movie.create(req.body);
    res.send({ success: true, message: "Movie added successfully", data: newMovie });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});

// ✅ Get all movies
router.get("/get-all-movies", async (req, res) => {
  try {
    const movies = await Movie.findAll({ order: [["createdAt", "DESC"]] });
    res.send({ success: true, message: "Movies fetched successfully", data: movies });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});

// ✅ Update Movie
router.post("/update-movie", authMiddleware, async (req, res) => {
  try {
    const { movieId, ...updates } = req.body;
    await Movie.update(updates, { where: { id: movieId } });
    res.send({ success: true, message: "Movie updated successfully" });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});

// ✅ Delete Movie
router.post("/delete-movie", authMiddleware, async (req, res) => {
  try {
    await Movie.destroy({ where: { id: req.body.movieId } });
    res.send({ success: true, message: "Movie deleted successfully" });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});

// ✅ Get Movie by ID
router.get("/get-movie-by-id/:id", async (req, res) => {
  try {
    const movie = await Movie.findByPk(req.params.id);
    res.send({ success: true, message: "Movie fetched successfully", data: movie });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});

module.exports = router;
