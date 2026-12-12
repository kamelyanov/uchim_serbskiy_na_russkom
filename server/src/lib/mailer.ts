import nodemailer from 'nodemailer';
import type { Env } from '../config/env.js';

export async function sendPasswordReset(env: Env, email: string, token: string): Promise<void> {
  if (!env.SMTP_URL || !env.MAIL_FROM || !env.APP_URL) throw new Error('Mail delivery is not configured');
  const transport = nodemailer.createTransport(env.SMTP_URL);
  const url = new URL('/reset-password', env.APP_URL);
  url.searchParams.set('token', token);
  await transport.sendMail({ from: env.MAIL_FROM, to: email, subject: 'Восстановление пароля', text: `Ссылка действительна 15 минут: ${url.toString()}` });
}
