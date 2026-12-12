import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: 'smtp.resend.com',
  secure: true,
  port: 465,
  auth: {
    user: 'resend',
    pass: process.env.RESEND_API_KEY,
  },
});

const info = await transporter.sendMail({
  from: 'onboarding@resend.dev',
  to: 'YOUR_REAL_EMAIL@gmail.com',
  subject: 'Hello from GRIND WORLD',
  html: '<strong>it works! HA RE GRIND\'E</strong>',
});

console.log('Message sent:', info.messageId);
