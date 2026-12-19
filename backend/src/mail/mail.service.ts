
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transporter;

  constructor(private readonly configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('MAIL_HOST'),
      port: Number(this.configService.get<string>('MAIL_PORT')),
      secure: this.configService.get<string>('MAIL_SECURE') === 'true',
      auth: {
        user: this.configService.get<string>('MAIL_USER'),
        pass: this.configService.get<string>('MAIL_PASSWORD'),
      },
    });
  }

  async sendVerificationEmail(email: string, token: string) {
    const frontendUrl = this.configService.getOrThrow<string>('FRONTEND_URL');
    const link = `${frontendUrl}/verify-email#token=${encodeURIComponent(token)}`;

    if (this.configService.get<string>('NODE_ENV') !== 'production') {
      this.logger.log(`Verification link for ${email}: ${link}`);
      return;
    }

    await this.transporter.sendMail({
      from: this.configService.get<string>('MAIL_FROM'),
      to: email,
      subject: 'Підтвердження електронної пошти',
      html: `
        <h2>Підтвердження електронної пошти</h2>
        <p>Для підтвердження адреси перейдіть за посиланням:</p>
        <a href="${link}">Підтвердити email</a>
      `,
    });

    this.logger.log('Verification email sent');
  }

  async sendPasswordResetEmail(email: string, token: string) {
    const frontendUrl = this.configService.getOrThrow<string>('FRONTEND_URL');
    const link = `${frontendUrl}/reset-password#token=${encodeURIComponent(token)}`;

    if (this.configService.get<string>('NODE_ENV') !== 'production') {
      this.logger.log(`Password reset link for ${email}: ${link}`);
      return;
    }

    await this.transporter.sendMail({
      from: this.configService.get<string>('MAIL_FROM'),
      to: email,
      subject: 'Відновлення пароля',
      html: `
        <h2>Відновлення пароля</h2>
        <p>Для створення нового пароля перейдіть за посиланням:</p>
        <a href="${link}">Відновити пароль</a>
      `,
    });

    this.logger.log('Password reset email sent');
  }
}
