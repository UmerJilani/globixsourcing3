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
    const {
      plan_name, plan_price, name, email, whatsapp, address,
      product_name, product_category, target_price, quantity,
      extra_category, total_price, picture_url,
    } = req.body;

    console.log("📩 [ORDER FORM] New request received from:", name, email);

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

    console.log("✅ [ORDER FORM] Email successfully sent to:", process.env.TO_EMAIL);

    return res.status(200).json({
      success: true,
      message: "Your request has been sent successfully. We will contact you soon.",
    });
  } catch (err) {
    console.error("❌ [ORDER FORM] Failed to send email:", err);
    return res.status(500).json({ success: false, message: "Failed to send. Please try again." });
  }
};