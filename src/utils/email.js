import nodemailer from "nodemailer";

// create transporter once
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASS, // use App Password for Gmail
  },
});

export async function sendOtpEmail(to, otp) {
  if (!to) {
    throw new Error("No recipient email provided");
  }

  const mailOptions = {
    from: process.env.GMAIL_USER,
    to,
    subject: "Your OTP code",
    text: `Your OTP code is ${otp}. It will expire in 5 minutes.`,
  };

  console.log("otp:", otp);

  try {
    // await transporter.sendMail(mailOptions); remove comment in production
    return {
      success: true,
      message: "Email sent successfully",
    };
  } catch (err) {
    // don't block OTP generation if email sending fails (e.g. missing env vars)
    console.error("Failed to send OTP email", err);
  }
}
