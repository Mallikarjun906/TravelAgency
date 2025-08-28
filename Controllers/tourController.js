import Booking from "../models/Booking.js";
// import jwt from "jsonwebtoken";

// // Middleware to verify JWT token
// function auth(req, res, next) {
//   const token = req.headers.authorization?.split(" ")[1];
//   if (!token) return res.status(401).json({ message: "⚠ No token provided" });

//   jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
//     if (err)
//       return res.status(403).json({ message: "⚠ Invalid or expired token" });
//     req.user = decoded;
//     next();
//   });
// }

// // Create a new booking
// export const createBooking = [
//   auth,
//   async (req, res) => {
//     try {
//       const booking = new Booking(req.body);
//       await booking.save();
//       res.json({ message: "✅ Booking successful!", booking });
//     } catch (err) {
//       res
//         .status(500)
//         .json({ message: "❌ Booking failed", error: err.message });
//     }
//   },
// ];

// // Test protected route
// export const protectedRoute = [
//   auth,
//   (req, res) => {
//     res.json({ message: "🔐 Token valid", user: req.user });
//   },
// ];

// Create a new booking (no login required)

// Create a new booking (email auto from user token)
export const createBooking = async (req, res) => {
  try {
    // Build booking with email taken from JWT payload (req.user)
    const booking = new Booking({
      tourId: req.body.tourId,
      name: req.body.name,
      // email: req.user.email, // 👈 auto attach email from token
      phone: req.body.phone,
      persons: req.body.persons,
      bookingDate: req.body.bookingDate,
    });

    await booking.save();

    res.status(201).json({
      success: true,
      message: "✅ Booking successful!",
      booking,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "❌ Booking failed",
      error: err.message,
    });
  }
};

export const getUserBookings = async (req, res) => {
  try {
    const userId = req.user.id; // comes from JWT
    const bookings = await Booking.find({ user: userId });
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
};
