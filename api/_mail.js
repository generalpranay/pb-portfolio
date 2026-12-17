// Shared contact-form mailer. The same file lives at server/lib/mail.js —
// keep the two copies identical. (Files starting with "_" are not Vercel routes.)
import nodemailer from 'nodemailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (v, max = 2000) => String(v ?? '').trim().slice(0, max);

// Visitors' text goes into an HTML email, so escape it.
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Reads EMAIL_* (preferred) or the older SMTP_* names. */
export function mailConfig() {
  const user = process.env.EMAIL_USER || process.env.SMTP_USER;
  const pass = process.env.EMAIL_PASS || process.env.SMTP_PASS;
  const to = process.env.EMAIL_TO || user;
  return user && pass ? { user, pass: pass.replace(/\s+/g, ''), to } : null;
}

/** Validates a form body. Returns { error } or { data }. */
export function validate(body = {}) {
  const data = {
    name: clean(body.name, 100),
    email: clean(body.email, 200),
    subject: clean(body.subject, 200),
    message: clean(body.message, 5000),
  };
  if (!data.name || !data.email || !data.subject || !data.message) return { error: 'Please fill in every field.' };
  if (!EMAIL_REGEX.test(data.email)) return { error: 'Please enter a valid email address.' };
  // Block header injection through the subject line.
  data.subject = data.subject.replace(/[\r\n]+/g, ' ');
  return { data };
}

/** Sends the message to Pranay and a short confirmation to the sender. */
export async function sendContact({ name, email, subject, message }, cfg) {
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: cfg.user, pass: cfg.pass },
  });

  const n = esc(name);
  const e = esc(email);
  const s = esc(subject);
  const body = esc(message).replace(/\n/g, '<br>');
  const wrap = (inner) => `<div style="font-family:Tahoma,Verdana,sans-serif;max-width:600px;margin:0 auto;border:3px solid #0831d9;border-top:0;border-radius:8px 8px 0 0;">
  <div style="background:#0050ee;color:#fff;font-weight:bold;padding:8px 12px;border-radius:6px 6px 0 0;">PranayOS — Portfolio contact</div>
  <div style="background:#ece9d8;padding:16px 18px;color:#000;line-height:1.6;">${inner}</div></div>`;

  await transporter.sendMail({
    from: `"Portfolio Contact" <${cfg.user}>`,
    to: cfg.to,
    replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
    subject: `[Portfolio] ${subject}`,
    text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
    html: wrap(`<p style="margin:0 0 8px"><b>From:</b> ${n} &lt;${e}&gt;<br><b>Subject:</b> ${s}</p>
      <div style="background:#fff;border:1px solid #7f9db9;padding:12px;">${body}</div>
      <p style="margin:10px 0 0;font-size:12px;color:#555">Reply to this email to answer ${n} directly.</p>`),
  });

  await transporter.sendMail({
    from: `"Pranay Bhalsod" <${cfg.user}>`,
    to: email,
    subject: `Thanks for your message: ${subject}`,
    text: `Hi ${name},\n\nThanks for reaching out through my portfolio. I've got your message and will reply soon.\n\nPranay Bhalsod\nSoftware Developer, Calgary, AB\nhttps://pranaybhalsod.com`,
    html: wrap(`<p style="margin:0 0 10px">Hi ${n},</p>
      <p style="margin:0 0 10px">Thanks for reaching out through my portfolio. I've got your message and will reply soon.</p>
      <p style="margin:0">Pranay Bhalsod<br>Software Developer · Calgary, AB<br>
      <a href="https://pranaybhalsod.com" style="color:#0b4fb0">pranaybhalsod.com</a> · <a href="https://github.com/generalpranay" style="color:#0b4fb0">GitHub</a></p>`),
  });
}
