
//sequel
const router = require("express").Router();
const authMiddleware = require("../middlewares/authMiddleware");
const Booking = require("../models/bookingModel");
const Show = require("../models/showModel");
const Movie = require("../models/movieModel");
const Theatre = require("../models/theatreModel");
const User = require("../models/userModel");

// ✅ Mock payment
router.post("/mock-payment", async (req, res) => {
  try {
    res.send({
      success: true,
      message: "Mock payment successful",
      data: {
        transactionId: "mock-" + Date.now(),
      },
    });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});

// ✅ Book a show
router.post("/book-show", authMiddleware, async (req, res) => {
  try {
    const { show, user, seats, transactionId } = req.body;

    // Create new booking
    const newBooking = await Booking.create({ showId: show, userId: user, seats, transactionId });

    // Update booked seats
    const existingShow = await Show.findByPk(show);
    const updatedSeats = [...(existingShow.bookedSeats || []), ...seats];
    await Show.update({ bookedSeats: updatedSeats }, { where: { id: show } });

    res.send({ success: true, message: "Show booked successfully", data: newBooking });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});


// router.post("/book-show", authMiddleware, async (req, res) => {
//   try {
//     const { show, user, seats, transactionId } = req.body;

//     // ✅ Validate input
//     if (!show || !user || !seats || seats.length === 0 || !transactionId) {
//       return res.status(400).send({
//         success: false,
//         message: "Missing required fields: show, user, seats, or transactionId",
//       });
//     }

//     // ✅ Check if show exists
//     const existingShow = await Show.findByPk(show);
//     if (!existingShow) {
//       return res.status(404).send({ success: false, message: "Show not found" });
//     }

//     // ✅ Check for duplicate seats
//     const alreadyBooked = existingShow.bookedSeats || [];
//     const duplicateSeats = seats.filter(seat => alreadyBooked.includes(seat));
//     if (duplicateSeats.length > 0) {
//       return res.status(400).send({
//         success: false,
//         message: `Seats already booked: ${duplicateSeats.join(", ")}`,
//       });
//     }

//     // ✅ Book show
//     const newBooking = await Booking.create({
//       showId: show,
//       userId: user,
//       seats,
//       transactionId,
//     });

//     // ✅ Update booked seats in show
//     const updatedSeats = [...alreadyBooked, ...seats];
//     await Show.update(
//       { bookedSeats: updatedSeats },
//       { where: { id: show } }
//     );

//     return res.send({
//       success: true,
//       message: "Show booked successfully",
//       data: newBooking,
//     });

//   } catch (error) {
//     console.error("Error booking show:", error);
//     res.status(500).send({ success: false, message: error.message });
//   }
// });


// ✅ Get bookings for user
// router.get("/get-bookings", authMiddleware, async (req, res) => {
//   try {
//     const bookings = await Booking.findAll({
//       where: { userId: req.userId },
//       include: [
//         {
//           model: Show,
//           include: [Movie, Theatre],
//         },
//         {
//           model: User,
//           attributes: { exclude: ["password"] },
//         },
//       ],
//       order: [["createdAt", "DESC"]],
//     });

//     res.send({ success: true, message: "Bookings fetched successfully", data: bookings });
//   } catch (error) {
//     res.send({ success: false, message: error.message });
//   }
// });


router.get("/get-bookings", authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.findAll({
  where: { userId: req.userId },
  include: [
    {
      model: Show,
      include: [
        { model: Movie },     // ✅ movie details
        { model: Theatre },   // ✅ theatre details
      ],
    },
    { model: User }, // optional, if needed in frontend
  ],
  order: [['createdAt', 'DESC']],
});


    res.send({ success: true, message: "Bookings fetched successfully", data: bookings });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
});

module.exports = router;
