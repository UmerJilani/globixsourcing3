const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  try {
    const { name, email, phone, website, company, product, quantity, targetPrice, services } = req.body;

    console.log("📩 [CONTACT FORM] New request received from:", name, email);

    if (!name || !email || !product) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and product description are required.",
      });
    }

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

    console.log("✅ [CONTACT FORM] Email successfully sent to:", process.env.TO_EMAIL);

    return res.status(200).json({ success: true, message: "Email sent!" });
  } catch (err) {
    console.error("❌ [CONTACT FORM] Failed to send email:", err);
    return res.status(500).json({ success: false, message: "Failed to send email." });
  }
};