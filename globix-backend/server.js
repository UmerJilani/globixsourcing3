require("dotenv").config();
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
app.use(express.json());
app.use(cors());

const transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, phone, website, company, product, quantity, targetPrice, services } = req.body;

    await transporter.sendMail({
      from: `"Globix Sourcing" <${process.env.SMTP_USER}>`,
      to: process.env.TO_EMAIL,
      replyTo: email,
      subject: `New Quote Request from ${name}`,
      html: `
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Company:</b> ${company}</p>
        <p><b>Website:</b> ${website}</p>
        <p><b>Services:</b> ${services}</p>
        <p><b>Quantity:</b> ${quantity}</p>
        <p><b>Target Price:</b> ${targetPrice}</p>
        <p><b>Product:</b> ${product}</p>
      `,
    });

    res.json({ success: true, message: "Email sent!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to send email." });
  }
});



app.post("/api/order", async (req, res) => {
  try {
    const {
      plan_name, plan_price, name, email, whatsapp, address,
      product_name, product_category, target_price, quantity,
      extra_category, total_price, picture_url,
    } = req.body;

    if (!name || !email || !product_name) {
      return res.status(400).json({ success: false, message: "Required fields missing." });
    }

    await transporter.sendMail({
      from: `"Globix Sourcing" <${process.env.SMTP_USER}>`,
      to: process.env.TO_EMAIL,
      replyTo: email,
      subject: `New ${plan_name} Plan Order from ${name}`,
      html: `
        <h2>${plan_name} Plan Order</h2>
        <p><b>Plan Price:</b> ${plan_price}</p>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>WhatsApp:</b> ${whatsapp}</p>
        <p><b>Address:</b> ${address}</p>
        <p><b>Product Name:</b> ${product_name}</p>
        <p><b>Product Category:</b> ${product_category}</p>
        <p><b>Target Price:</b> ${target_price}</p>
        <p><b>Quantity:</b> ${quantity}</p>
        <p><b>Extra Category:</b> ${extra_category}</p>
        <p><b>Total Price:</b> ${total_price}</p>
        ${picture_url ? `<p><b>Product Picture:</b></p><img src="${picture_url}" width="300" />` : "<p>No image attached</p>"}
      `,
    });

    res.json({ success: true, message: "Your request has been sent successfully. We will contact you soon." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to send. Please try again." });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));















