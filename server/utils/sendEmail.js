const nodemailer = require("nodemailer");

async function sendEmail(to, otp) {

    const testAccount = await nodemailer.createTestAccount();
    const transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        auth: {
            user: testAccount.user,
            pass: testAccount.pass
        }
    });

    const info = await transporter.sendMail({
        from: '"DevBlog Pro" <dev@devblog.com>',
        to : to,
        subject: "Your OTP for DevBlog Pro",
        text: `
      <h2>DevBlog Pro OTP</h2>
      <p>Your OTP is:</p>
      <h1>${otp}</h1>
      <p>This OTP is valid for 5 minutes.</p>
    `
    });

}

module.exports = sendEmail;
