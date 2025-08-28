import express from "express";

import { getDistance } from "../Controllers/owntourController.js";
const router = express.Router();
router.post("/distance", getDistance);

export default router;
