"use server"

import nodemailer from "nodemailer"
import dotenv from "dotenv"

dotenv.config()

export async function sendIdeaMail(idea: string) {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USERNAME,
        pass: process.env.SMTP_PASSWORD
      }
    });

    const mailOptions = {
      from: `"Portfolio Idea" <${process.env.SMTP_USERNAME}>`,
      to: process.env.MAIL_RECEIVER_ADDRESS,
      subject: "New Project Idea from Portfolio",
      text: idea,
      html: `<h2>New Project Idea</h2><p>${idea}</p>`
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (err) {
    console.log(err);
    return { success: false, error: "Failed to send email" };
  }
}
