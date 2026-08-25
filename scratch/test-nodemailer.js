const nodemailer = require('nodemailer');

async function testGmail() {
  console.log('Testing Gmail SMTP with the user\'s App Password...');
  
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'kannanakashaanju2004@gmail.com',
      pass: 'fxkuroqxwwjmmpyo' // space-removed App Password
    }
  });

  try {
    const info = await transporter.sendMail({
      from: '"Portfolio Test" <kannanakashaanju2004@gmail.com>',
      to: 'kannanakashaanju2004@gmail.com',
      subject: 'Test from Nodemailer',
      text: 'This is a test email to verify if SMTP is working on your network.'
    });
    console.log('Email sent successfully!', info.messageId);
  } catch (err) {
    console.error('Error sending email:', err);
  }
}

testGmail();
