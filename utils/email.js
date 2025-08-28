// utils/email.js
import dotenv from "dotenv";
dotenv.config();
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false, // Mailtrap: false
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendEmail({ to, subject, html }) {
  console.log("🚀 Using transporter:", {
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    user: process.env.SMTP_USER,
  });

  try {
    const info = await transporter.sendMail({
      from: process.env.FROM_EMAIL,
      to,
      subject,
      html,
    });
    console.log("✅ Mail sent:", info.messageId);
    return info;
  } catch (err) {
    console.error("❌ Email send error:", err.message);
    throw err;
  }
}

// ===== TEST EMAIL (ES MODULE FRIENDLY) =====
(async () => {
  try {
    console.log("🚀 Sending test email...");
    await sendEmail({
      to: "your_test_email@mail.com",
      subject: "Test Email",
      html: "<h1>Hello from Mailtrap!</h1>",
    });
    console.log("✅ Test email sent successfully!");
  } catch (err) {
    console.error("❌ Test email failed:", err.message);
  }
})();
