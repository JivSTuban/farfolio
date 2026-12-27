import nodemailer from 'nodemailer';

const { SMTP_HOST, SMTP_USER, SMTP_PASS, CONTACT_FROM, CONTACT_TO } = process.env;

const transport = nodemailer.createTransport({
  host: SMTP_HOST,
  port: 587,
  requireTLS: true,
  auth: { user: SMTP_USER, pass: SMTP_PASS },
  connectionTimeout: 5000,
  greetingTimeout: 5000,
  socketTimeout: 8000,
  disableFileAccess: true,
  disableUrlAccess: true,
});

export const send = async ({ name, email, message }) => {
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_FROM || !CONTACT_TO) throw Object.assign(new Error('mail settings missing'), { code: 'ENOTSET' });
  const mail = {
    from: { name: 'Portfolio form', address: CONTACT_FROM },
    to: CONTACT_TO,
    replyTo: { name, address: email },
    subject: `Portfolio message from ${name}`,
    text: `${message}\n\n${name}\n${email}`,
  };
  try {
    return await transport.sendMail(mail);
  } catch (e) {
    if (e.command !== 'CONN') throw e; // only a connection that never opened is safe to try again
    return transport.sendMail(mail);
  }
};
