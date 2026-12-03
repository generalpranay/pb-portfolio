import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio.js';
import { LogoMark } from './icons.jsx';

// Boot (black screen + progress bar) → Welcome (blue sign-in screen) → desktop.
const BOOT_MS = 2600;
const WELCOME_MS = 1500;

export const BOOT_KEY = 'pranayos-booted';

export function shouldBoot() {
  try {
    if (window.location.hash) return false;            // deep links go straight to the window
    if (sessionStorage.getItem(BOOT_KEY)) return false; // once per tab
  } catch { /* storage blocked: boot anyway */ }
  return true;
}

export default function BootScreen({ onDone }) {
  const [phase, setPhase] = useState('boot'); // boot | welcome | out

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t1 = setTimeout(() => setPhase('welcome'), reduced ? 600 : BOOT_MS);
    const t2 = setTimeout(() => setPhase('out'), reduced ? 1200 : BOOT_MS + WELCOME_MS);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  useEffect(() => {
    if (phase !== 'out') return;
    try { sessionStorage.setItem(BOOT_KEY, '1'); } catch { /* ignore */ }
    const t = setTimeout(onDone, 350); // let the fade finish
    return () => clearTimeout(t);
  }, [phase, onDone]);

  // Any key or click skips (only while the boot screen is showing).
  useEffect(() => {
    const skip = () => setPhase('out');
    window.addEventListener('keydown', skip);
    return () => window.removeEventListener('keydown', skip);
  }, []);

  const skip = () => setPhase('out');

  return (
    <div className={`boot ${phase === 'out' ? 'boot-out' : ''}`} onClick={skip} role="status" aria-live="polite">
      {phase === 'boot' && (
        <div className="boot-black">
          <div className="boot-center">
            <div className="boot-logo">
              <LogoMark size={72} />
              <span className="boot-name">Pranay<b>OS</b></span>
            </div>
            <div className="boot-edition">Software Developer Edition</div>
            <div className="boot-bar" aria-label="Loading">
              <div className="boot-blocks"><i /><i /><i /></div>
            </div>
          </div>
          <div className="boot-foot">
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
            <span>Click or press any key to skip</span>
          </div>
        </div>
      )}

      {phase !== 'boot' && (
        <div className="welcome">
          <div className="welcome-band top" />
          <div className="welcome-mid">
            <div className="welcome-word">welcome</div>
            <div className="welcome-user">
              <span className="welcome-tile">PB</span>
              <span>
                <b>{PROFILE.name}</b>
                <small>Loading your personal settings…</small>
              </span>
            </div>
          </div>
          <div className="welcome-band bottom">
            <button className="boot-skip" onClick={skip}>Skip</button>
          </div>
        </div>
      )}
    </div>
  );
}
