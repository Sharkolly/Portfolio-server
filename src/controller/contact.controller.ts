import type { Response, Request, NextFunction } from "express";
import send_mail from "../services/nodemailer.service";
import transporter from "../helper/nodemailer.helper";

export const contact_form = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { name, email, message } = req.body;

  console.log(name, email, message)

  try {
    // const send_message = await send_mail(name, email, message);
      await transporter.sendMail({
    from: process.env.Email,
    to: process.env.Email,
    subject: `Contact Form Portfolio <${name} >`,
    text: `${message} ${email}`,
  });

    return res
      .status(200)
      .json({ message: "Email sent successfully", success: true });
  } catch (error) {
    next(error);
  }
};
