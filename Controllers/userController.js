import bcrypt from "bcryptjs";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import User from "../Models/Usermodels.js";
import { sendEmail } from "../utils/email.js";

import Booking from "../models/Booking.js";

// POST /api/auth/register
export const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ message: "Email already in use" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const verificationToken = crypto.randomBytes(32).toString("hex");
    const verificationTokenExpires = new Date(Date.now() + 1000 * 60 * 60 * 24); // 24h

    const user = await User.create({
      email: email.toLowerCase(),

      password: hashed,

      verificationToken,
      verificationTokenExpires,
    });

    const verifyLink = `http://127.0.0.1:5500/Frentend/camponets/login.html?token=${verificationToken}`;

    await sendEmail({
      to: user.email,
      subject: "Verify your travel account",
      html: `
        <div style="font-family:Arial,sans-serif;">
          <h2>Verify your email</h2>
          <p>Hi ${user.email}, click the button below to verify your account.</p>
          <p><a href="${verifyLink}" style="background:#4f46e5;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none;">Verify Email</a></p>
          <p>Or copy this link:<br>${verifyLink}</p>
          <p>This link expires in 24 hours.</p>
        </div>
      `,
    });

    res
      .status(201)
      .json({ message: "✅ Registered! Please check your email to verify." });
  } catch (err) {
    res
      .status(500)
      .json({ message: "❌ Registration failed", error: err.message });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;

    const user = await User.findOne({
      verificationToken: token,
      verificationTokenExpires: { $gt: new Date() },
    });

    if (!user) {
      return res.redirect(
        `http://127.0.0.1:5500/Frentend/camponets/login.html?status=invalid-token`
      );
    }

    user.isVerified === true;
    user.verificationToken = undefined;
    user.verificationTokenExpires = undefined;
    await user.save();

    console.log("User verified:", user);

    return res.redirect(
      `http://127.0.0.1:5500/Frentend/camponets/login.html?status=verified&email=${user.email}`
    );
  } catch (err) {
    console.error("❌ Verification error:", err);
    return res.redirect(
      `http://localhost:5500/components/login.html?status=error`
    );
  }
};

// POST /api/auth/login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user)
      return res.status(404).json({ message: "Invalid email or password" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok)
      return res.status(400).json({ message: "Invalid email or password" });

    if (!user.isVerified) {
      return res
        .status(403)
        .json({ message: "Please verify your email before logging in" });
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        fullName: user.fullName,
        userType: user.userType,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ message: "✅ Login successful", token });
  } catch (err) {
    res.status(500).json({ message: "❌ Login failed", error: err.message });
  }
};

// POST /api/auth/resend-verification
export const resendVerification = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.isVerified)
      return res.status(400).json({ message: "Already verified" });

    const token = crypto.randomBytes(32).toString("hex");
    user.verificationToken = token;
    user.verificationTokenExpires = new Date(Date.now() + 1000 * 60 * 60 * 24);
    await user.save();

    const verifyLink = `${process.env.API_BASE_URL}/api/auth/verify-email?token=${token}`;

    await sendEmail({
      to: user.email,
      subject: "Verify your Fixo account (Resent)",
      html: `<p>Click to verify: <a href="${verifyLink}">${verifyLink}</a></p>`,
    });

    res.json({ message: "✅ Verification email resent" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "❌ Could not resend", error: err.message });
  }
};
