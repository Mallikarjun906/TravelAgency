import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import userRouters from "./Routes/userRoutes.js";
import prodectRoutes from "./Routes/toursRoutes.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;
const app = express();

app.use(cors());

app.use(
  cors({
    origin: "*", // Allow all for testing
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(express.static(path.join(__dirname, "../Frentend")));

app.get("/", (req, res) => {
  res.send("Welcome to the backend server!");
});

// Register endpoint

app.use("/user", userRouters);
app.use("/Tours", prodectRoutes);

console.log("SMTP_HOST =>", process.env.SMTP_HOST);
console.log("SMTP_PORT =>", process.env.SMTP_PORT);
// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("MongoDB connected successfully");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
