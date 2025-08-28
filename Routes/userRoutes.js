import { Router } from "express";

import {
  register,
  verifyEmail,
  login,
  resendVerification,
} from "../Controllers/userController.js";

const router = Router();

router.post("/register", register);
router.get("/verify-email", verifyEmail);
router.post("/login", login);
router.post("/resend-verification", resendVerification);

export default router;
