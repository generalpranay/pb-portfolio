import { mailConfig, validate, sendContact } from './_mail.js';

// Simple in-memory rate limiter (resets per serverless instance)
const submissions = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  const max = 5;
  const entry = submissions.get(ip);
  if (!entry || now > entry.resetAt) {
    submissions.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }
  if (entry.count >= max) return true;
  entry.count++;
  return false;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || 'unknown';
  if (isRateLimited(ip)) {
    return res.status(429).json({ error: 'Too many messages sent. Please try again in an hour.' });
  }

  const { error, data } = validate(req.body);
  if (error) return res.status(400).json({ error });

  const cfg = mailConfig();
  if (!cfg) {
    console.error('[contact] EMAIL_USER / EMAIL_PASS are not set in the Vercel project.');
    return res.status(503).json({ code: 'not_configured', error: 'The contact form is offline right now.' });
  }

  try {
    await sendContact(data, cfg);
    return res.json({ message: "Message sent! You'll get a confirmation email, and I'll reply soon." });
  } catch (err) {
    console.error('[contact] send failed:', err.code || '', err.message);
    return res.status(502).json({ code: 'send_failed', error: "Your message couldn't be sent." });
  }
}
