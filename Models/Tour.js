import mongoose from "mongoose";

const tourSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  destination: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    required: true,
  },
  duration: {
    type: Number, // in days
    required: true,
  },
  availableSeats: {
    type: Number,
    default: 10,
  },
  image: {
    type: String, // image URL
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
const Tour = mongoose.model("Tour", tourSchema);
export default Tour;
