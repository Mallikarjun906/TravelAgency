import dotenv from "dotenv";
import nodemailer from "nodemailer";

// Load environment variables
dotenv.config();

console.log("Environment variables:");
console.log("BREVO_SMTP_HOST:", process.env.BREVO_SMTP_HOST);
console.log("BREVO_SMTP_PORT:", process.env.BREVO_SMTP_PORT);
console.log("BREVO_SMTP_USER:", process.env.BREVO_SMTP_USER);
console.log("BREVO_SMTP_PASSWORD exists:", !!process.env.BREVO_SMTP_PASSWORD);

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.BREVO_SMTP_HOST,
  port: parseInt(process.env.BREVO_SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.BREVO_SMTP_USER,
    pass: process.env.BREVO_SMTP_PASSWORD,
  },
});

// Test connection
async function testConnection() {
  try {
    console.log("\nTesting connection to Brevo SMTP server...");
    await transporter.verify();
    console.log("✅ Connection successful!");

    // Try to send a test email
    console.log("\nSending test email...");
    const info = await transporter.sendMail({
      from: process.env.BREVO_SMTP_USER,
      to: process.env.BREVO_SMTP_USER, // Send to yourself
      subject: "Test Email from Brevo",
      text: "This is a test email from Brevo SMTP",
      html: "<p>This is a <b>test email</b> from Brevo SMTP</p>",
    });

    console.log("✅ Test email sent successfully!");
    console.log("Message ID:", info.messageId);
  } catch (error) {
    console.error("❌ Error:", error.message);
    if (error.code === "ESOCKET") {
      console.log("\nThis means Node.js cannot connect to the SMTP server.");
      console.log("Possible causes:");
      console.log("1. Incorrect hostname in BREVO_SMTP_HOST");
      console.log("2. Firewall blocking port 587");
      console.log("3. Network connectivity issues");
      console.log("4. Brevo server temporarily down");
    }
  }
}

testConnection();
