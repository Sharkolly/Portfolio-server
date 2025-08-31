import transporter from "../helper/nodemailer.helper";

const send_mail = async (name: string, email: string, message: string) => {
  await transporter.sendMail({
    from: process.env.Email,
    to: process.env.Email,
    subject: `Contact Form Portfolio <${name} >`,
    text: `${message} ${email}`,
  });
};

export default send_mail;
