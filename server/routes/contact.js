import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { mailConfig, validate, sendContact } from '../lib/mail.js';

const router = Router();

// 5 submissions per IP per hour
const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many messages sent. Please try again in an hour.' },
});

router.post('/', limiter, async (req, res) => {
  const { error, data } = validate(req.body);
  if (error) return res.status(400).json({ error });

  const cfg = mailConfig();
  if (!cfg) {
    console.error('[contact] EMAIL_USER / EMAIL_PASS are not set in server/.env.');
    return res.status(503).json({ code: 'not_configured', error: 'The contact form is offline right now.' });
  }

  try {
    await sendContact(data, cfg);
    return res.json({ message: "Message sent! You'll get a confirmation email, and I'll reply soon." });
  } catch (err) {
    console.error('[contact] send failed:', err.code || '', err.message);
    return res.status(502).json({ code: 'send_failed', error: "Your message couldn't be sent." });
  }
});

export default router;
