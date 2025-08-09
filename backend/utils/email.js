const nodemailer = require("nodemailer");

async function sendEmail(options) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user:'abdullahashraf1398@gmail.com',
      pass: 'axyvfsxfrlgkyexs'
    }
  });

  const info = await transporter.sendMail(    {
      from:'JB Support ',
      to: options.email,
      subject: options.subject,
      text: options.message,
    });

  console.log("✅ Email sent:", info.response);
}

module.exports=sendEmail;