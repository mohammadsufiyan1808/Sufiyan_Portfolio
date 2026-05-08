"use server";

import nodemailer from "nodemailer";

// Create a Nodemailer transporter using SMTP
// You will need to configure these environment variables
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // App password if using Gmail
  },
});

export async function sendEmail(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const subject = formData.get("subject") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !subject || !message) {
    return { error: "All fields are required" };
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { error: "Invalid email address" };
  }

  try {
    const htmlContent = `
      <div style="font-family: sans-serif; padding: 20px; color: #333;">
        <h2 style="border-bottom: 1px solid #eee; padding-bottom: 10px;">New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <div style="margin-top: 20px; padding: 15px; background-color: #f9f9f9; border-radius: 5px;">
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
        <hr style="border: 0; border-top: 1px solid #eee; margin-top: 30px;" />
        <p style="font-size: 12px; color: #888;">Sent from Mohammad Sufiyan's Portfolio</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"${name}" <${email}>`, // Note: Some SMTP services (like Gmail) rewrite the 'from' address to the authenticated user.
      to: "mohammadsufiyan1808@gmail.com",
      subject: `New Message: ${subject}`,
      replyTo: email,
      html: htmlContent,
    });

    return { success: true };
  } catch (err) {
    console.error("Nodemailer error:", err);
    return { error: "Failed to send email. Please verify your SMTP settings." };
  }
}
