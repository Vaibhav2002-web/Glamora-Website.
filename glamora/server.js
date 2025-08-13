const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ Use correct Gmail address and App Password (fix typo)
const RECEIVER_EMAIL = 'zapzapzap374@gmail.com'; // ✅ FIXED: corrected typo in email
const APP_PASSWORD = 'your-app-password-here';   // ✅ REPLACE this with actual Gmail App Password

// ✅ Setup Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: RECEIVER_EMAIL,
    pass: APP_PASSWORD,
  },
});

// ✅ Handle POST request to place order
app.post('/place-order', (req, res) => {
  const { name, email, address, items, total, paymentMode } = req.body;

  if (!email || !items || items.length === 0) {
    return res.status(400).json({ message: 'Invalid order data' });
  }

  const itemList = items
    .map(item => `• ${item.name} x${item.quantity} - ₹${item.price * item.quantity}`)
    .join('\n');

  const mailOptions = {
    from: RECEIVER_EMAIL,
    to: email,
    subject: '🛍️ Glamora Order Confirmation',
    text: `
Hi ${name || 'Valued Customer'},

Thank you for placing your order with Glamora! Here's your order summary:

🧾 Items:
${itemList}

💰 Total Amount: ₹${total}
🏠 Delivery Address: ${address}
💳 Payment Mode: ${paymentMode}

We will process your order shortly. If it's COD, please have the amount ready upon delivery. For prepaid orders, no further action is needed.

Stay beautiful ✨  
Team Glamora
    `,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('❌ Email send failed:', error);
      return res.status(500).json({ message: 'Failed to send email', error });
    }
    console.log('✅ Email sent:', info.response);
    return res.status(200).json({ message: 'Order placed and email sent!' });
  });
});

// ✅ Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
