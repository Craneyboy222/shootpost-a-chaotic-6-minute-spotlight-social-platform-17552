import nodemailer from 'nodemailer';
import { ErrorHandler, logger } from '../utils';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export class EmailService {
  async sendEmail(to: string, subject: string, text: string) {
    try {
      await transporter.sendMail({ from: process.env.SMTP_USER, to, subject, text });
    } catch (error) {
      logger.error(`Failed to send email: ${error.message}`);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }
}