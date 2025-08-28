import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER || "your-gmail-username@gmail.com",
    pass: process.env.EMAIL_PASS || "your-gmail-password",
  },
});

const sendOTPEmail = async (email, otp) => {
  try {
    const info = await transporter.sendMail({
      from: '"Travel App" <no-reply@travelapp.com>',
      to: email,
      subject: "Your OTP Code",
      text: `Your OTP is: ${otp}`,
      html: `<p>Your OTP is: <b>${otp}</b></p>`,
    });

    console.log(`✅ OTP email sent to ${email}`);
    console.log("Message ID:", info.messageId);
  } catch (error) {
    console.error("❌ Error sending email:", error.message);
  }
};

export default sendOTPEmail;
