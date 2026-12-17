import { useState } from 'react';
import { useCalgaryTime } from '../hooks/index.js';
import { PROFILE } from '../data/portfolio.js';

const EMPTY = { name: '', email: '', subject: '', message: '' };
const STATUS_TEXT = {
  green: 'Available now — work hours (9am–6pm MT)',
  amber: 'Evening in Calgary — may reply tomorrow',
  gray: 'Off hours in Calgary — will reply next business day',
};
const DOT = { green: '#2e9e2e', amber: '#e8a317', gray: '#8a8a8a' };

export default function ContactApp() {
  const { time, status } = useCalgaryTime();
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [copied, setCopied] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  // Opens the visitor's own email app with their message filled in.
  const mailtoHref = () => {
    const body = `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(form.subject || 'Hello from your portfolio')}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      setFeedback({ ok: false, msg: 'Please fill in every field.' });
      return;
    }
    setLoading(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setFeedback({ ok: true, msg: data.message || "Message sent! I'll be in touch soon." });
        setForm(EMPTY);
      } else if (res.status === 400 || res.status === 429) {
        setFeedback({ ok: false, msg: data.error || 'Please check the form and try again.' });
      } else {
        // Server problem: keep what they typed and offer their email app instead.
        setFeedback({ ok: false, fallback: true, msg: `${data.error || "Your message couldn't be sent."} You can send it from your own email app instead:` });
      }
    } catch {
      setFeedback({ ok: false, fallback: true, msg: 'No connection to the server. You can send it from your own email app instead:' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wbody" style={{ padding: 14 }}>
      {/* Get in touch: direct email first */}
      <div style={{ background: '#fff', border: '1px solid #7f9db9', padding: '12px 14px', marginBottom: 14 }}>
        <h2 className="h-title" style={{ fontSize: 18 }}>Get in touch</h2>
        <p style={{ margin: '4px 0 10px', lineHeight: 1.5 }}>
          Hiring, a project, or just want to talk shop? Email me directly or send a message below.
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <a href={`mailto:${PROFILE.email}`} style={{ fontSize: 16, fontWeight: 'bold' }}>{PROFILE.email}</a>
          <button className="xpbtn" onClick={copyEmail} style={{ padding: '3px 10px', minHeight: 26 }}>
            {copied ? 'Copied ✓' : 'Copy'}
          </button>
        </div>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 8, fontSize: 12 }}>
          <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <p style={{ margin: '10px 0 0', fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: '50%', background: DOT[status] }} />
          <span>{time || '--:--'} in Calgary · {STATUS_TEXT[status]}</span>
        </p>
      </div>

      {/* Message form */}
      <form onSubmit={onSubmit} noValidate>
        <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '72px minmax(0, 1fr)', gap: 8, alignItems: 'center' }}>
          <span>To:</span>
          <span className="field" style={{ background: '#f4f3ee' }}>{PROFILE.email}</span>
          <label htmlFor="cf-name">Name:</label>
          <input id="cf-name" name="name" className="field" value={form.name} onChange={onChange} autoComplete="name" />
          <label htmlFor="cf-email">From:</label>
          <input id="cf-email" name="email" type="email" className="field" value={form.email} onChange={onChange} autoComplete="email" placeholder="you@company.com" />
          <label htmlFor="cf-subject">Subject:</label>
          <input id="cf-subject" name="subject" className="field" value={form.subject} onChange={onChange} />
        </div>
        <label htmlFor="cf-message" style={{ display: 'block', margin: '10px 0 4px' }}>Message:</label>
        <textarea id="cf-message" name="message" rows={5} className="field" style={{ resize: 'vertical' }} value={form.message} onChange={onChange} />

        {feedback && (
          <p role="alert" style={{ margin: '8px 0 0', padding: '6px 8px', border: `1px solid ${feedback.ok ? '#2e9e2e' : '#c3381c'}`, background: feedback.ok ? '#eaf7ea' : '#fdecea' }}>
            {feedback.msg}
            {feedback.fallback && (
              <>
                {' '}
                <a className="xpbtn" href={mailtoHref()} style={{ marginTop: 6, padding: '3px 12px' }}>Open in my email app</a>
              </>
            )}
          </p>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
          <button className="xpbtn" type="submit" disabled={loading}>{loading ? 'Sending…' : 'Send'}</button>
        </div>
      </form>
    </div>
  );
}
