process.on("uncaughtException", (err) => {
  console.error("UNCAUGHT EXCEPTION:", err);
});

process.on("unhandledRejection", (err) => {
  console.error("UNHANDLED REJECTION:", err);
});


import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   EMAIL CONFIG
========================= */
const transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});


/* =========================
   CONSULTATION FORM
========================= */
app.post("/api/consultation", async (req, res) => {
   console.log("CONSULTATION HIT"); // 👈 ADD THIS

  const { name, email, phone, city, legalConcern } = req.body;

  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "Consultation Request",
      html: `
        <h2>Consultation Form</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>City:</b> ${city}</p>
        <p><b>Legal Concern:</b> ${legalConcern}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({ success: true, message: "Consultation sent" });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error" });
  }
});

/* =========================
   CONTACT FORM (SECOND FORM)
========================= */
app.post("/api/contact", async (req, res) => {
  const { name, email, phone, city, legalConcern, service } = req.body;

  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "Contact Form Submission",
      html: `
        <h2>Contact Form</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>City:</b> ${city}</p>
        <p><b>Service:</b> ${service}</p>
        <p><b>Legal Concern:</b> ${legalConcern}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({ success: true, message: "Contact form sent" });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error" });
  }
});

setInterval(() => {
  console.log("Server alive...");
}, 5001);

app.listen(5001, () => console.log("Server running on port 5001"));