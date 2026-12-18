const nodemailer = require('nodemailer');

let transporter;

function getTransporter() {
  if (transporter) return transporter;

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error('Email delivery is not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASS.');
  }

  transporter = nodemailer.createTransport({
    host,
    port,
    secure: String(process.env.SMTP_SECURE || 'false').toLowerCase() === 'true',
    auth: { user, pass },
  });
  return transporter;
}

async function sendPasswordResetOtp(email, code) {
  if (process.env.NODE_ENV !== 'production' && (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS)) {
    console.log(`Development password reset code for ${email}: ${code}`);
    return;
  }

  const from = process.env.MAIL_FROM || process.env.SMTP_USER;
  await getTransporter().sendMail({
    from,
    to: email,
    subject: 'Your ShopNest password reset code',
    text: `Your password reset code is ${code}. It expires in 10 minutes.`,
    html: `
      <p>Your password reset code is:</p>
      <h2 style="letter-spacing:4px">${code}</h2>
      <p>This code expires in 10 minutes.</p>
    `,
  });
}

module.exports = { sendPasswordResetOtp };
