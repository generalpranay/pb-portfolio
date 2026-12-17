import { useCallback, useEffect, useRef, useState } from 'react';
import Window from './Window.jsx';
import { APP_ICONS, LinkedInIcon, LogoMark } from './icons.jsx';
import { useViewport, TASKBAR_H } from './useViewport.js';
import { PROFILE } from '../data/portfolio.js';
import AboutApp from '../apps/AboutApp.jsx';
import NotepadApp from '../apps/NotepadApp.jsx';
import ProjectsApp from '../apps/ProjectsApp.jsx';
import ResumeApp from '../apps/ResumeApp.jsx';
import SkillsApp from '../apps/SkillsApp.jsx';
import ContactApp from '../apps/ContactApp.jsx';
import GithubApp from '../apps/GithubApp.jsx';

// id → window defaults (desktop sizes; shrunk to fit smaller screens). Order = icon order.
const APPS = {
  about:    { label: 'About Me',      title: 'About Me — System Properties',  x: 130, y: 26, w: 560, h: undefined, C: AboutApp },
  projects: { label: 'My Projects',   title: 'C:\\Pranay\\My Projects',       x: 170, y: 40, w: 840, h: 580, C: ProjectsApp },
  resume:   { label: 'Résumé.doc',    title: 'Résumé.doc — WordPad',          x: 250, y: 20, w: 680, h: 600, C: ResumeApp },
  skills:   { label: 'Skills',        title: 'Control Panel — Skills',        x: 320, y: 46, w: 760, h: 580, C: SkillsApp },
  contact:  { label: 'Get in touch',  title: 'New Message — Get in touch',    x: 420, y: 50, w: 580, h: undefined, C: ContactApp },
  github:   { label: 'GitHub',        title: 'github.com/generalpranay — Internet', x: 300, y: 70, w: 780, h: 540, C: GithubApp },
  news:     { label: 'whats-new.txt', title: 'whats-new.txt — Notepad',       x: 720, y: 60, w: 470, h: undefined, C: NotepadApp },
};

const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), Math.max(lo, hi));

/** Window size for this viewport: never wider or taller than the screen. */
function sizeFor(app, vp) {
  const deskH = vp.h - TASKBAR_H;
  return {
    w: Math.min(app.w, vp.w - 16),
    h: app.h ? Math.min(app.h, deskH - 16) : undefined,
  };
}

/** Where a newly opened window goes: its default spot, pulled in so it fits. */
function fitPos(app, vp) {
  const s = sizeFor(app, vp);
  const deskH = vp.h - TASKBAR_H;
  const iconsW = vp.w >= 900 ? 110 : 8;
  return {
    x: clamp(app.x, Math.min(iconsW, vp.w - s.w - 8), vp.w - s.w - 8),
    y: clamp(app.y, 8, deskH - (s.h ?? 420) - 8),
  };
}

function initialState(vp) {
  const fromHash = window.location.hash.replace('#', '');
  let ids;
  if (APPS[fromHash]) ids = [fromHash];
  else if (vp.compact) ids = [];               // phones start on the home screen
  else if (vp.w < 1100) ids = ['about'];       // tablets: one window, no overlap
  else ids = ['news', 'about'];
  const wins = {};
  ids.forEach((id) => { wins[id] = { ...fitPos(APPS[id], vp), min: false, max: false, payload: null }; });
  return { wins, z: ids };
}

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  return <time dateTime={now.toISOString()}>{now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</time>;
}

export default function Desktop() {
  const vp = useViewport();
  const [{ wins, z }, setOS] = useState(() => initialState(vp));
  const [startOpen, setStartOpen] = useState(false);
  const [tip, setTip] = useState(true);
  const backStack = useRef([]); // windows opened on a phone, so the Back button closes them

  const visible = z.filter((id) => wins[id] && !wins[id].min);
  const top = visible[visible.length - 1];
  const deskH = vp.h - TASKBAR_H;

  const focus = useCallback((id) => {
    setOS((s) => {
      if (!s.wins[id]) return s;
      if (s.z[s.z.length - 1] === id && !s.wins[id].min) return s;
      return { wins: { ...s.wins, [id]: { ...s.wins[id], min: false } }, z: [...s.z.filter((x) => x !== id), id] };
    });
  }, []);

  const closeNow = useCallback((id) => {
    setOS((s) => {
      if (!s.wins[id]) return s;
      const { [id]: _gone, ...rest } = s.wins;
      return { wins: rest, z: s.z.filter((x) => x !== id) };
    });
  }, []);

  const openApp = useCallback((id, payload = null) => {
    if (!APPS[id]) return;
    setStartOpen(false);
    if (vp.compact && !backStack.current.includes(id)) {
      backStack.current.push(id);
      window.history.pushState({ pranayos: backStack.current.length }, '');
    }
    setOS((s) => {
      const existing = s.wins[id];
      const win = existing
        ? { ...existing, min: false, payload: payload ?? existing.payload }
        : { ...fitPos(APPS[id], vp), min: false, max: false, payload };
      return { wins: { ...s.wins, [id]: win }, z: [...s.z.filter((x) => x !== id), id] };
    });
  }, [vp]);

  const close = (id) => {
    const stack = backStack.current;
    if (stack[stack.length - 1] === id) {
      window.history.back(); // popstate below does the closing
      return;
    }
    backStack.current = stack.filter((x) => x !== id);
    closeNow(id);
  };

  const patch = (id, p) => setOS((s) => ({ ...s, wins: { ...s.wins, [id]: { ...s.wins[id], ...p } } }));

  // Screen resized or rotated: pull every open window fully back on screen.
  useEffect(() => {
    setOS((s) => {
      const wins = {};
      Object.entries(s.wins).forEach(([id, w]) => {
        const size = sizeFor(APPS[id], vp);
        wins[id] = {
          ...w,
          x: clamp(w.x, 8, vp.w - size.w - 8),
          y: clamp(w.y, 8, vp.h - TASKBAR_H - (size.h ?? 300) - 8),
        };
      });
      return { ...s, wins };
    });
  }, [vp.w, vp.h]); // eslint-disable-line react-hooks/exhaustive-deps

  // Phone Back button / gesture closes the window on top instead of leaving the site.
  useEffect(() => {
    const onPop = (e) => {
      const depth = e.state?.pranayos ?? 0;
      while (backStack.current.length > depth) closeNow(backStack.current.pop());
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [closeNow]);

  // Links like /#projects open that window, even after the page has loaded.
  useEffect(() => {
    const onHash = () => openApp(window.location.hash.replace('#', ''));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [openApp]);

  // Esc closes the Start menu.
  useEffect(() => {
    if (!startOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setStartOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [startOpen]);

  const taskClick = (id) => {
    if (id === top) patch(id, { min: true });
    else focus(id);
  };

  return (
    <div className={`os ${vp.compact ? 'compact' : ''}`}>
      <div className="os-wall" aria-hidden="true" />
      <h1 className="sr-only">{PROFILE.name}, {PROFILE.role} in {PROFILE.location}</h1>

      <main className="os-desk" onPointerDown={() => startOpen && setStartOpen(false)}>
        {vp.compact && (
          <section className="widget" aria-label="Profile">
            <span className="widget-avatar" aria-hidden="true">PB</span>
            <div style={{ minWidth: 0 }}>
              <b className="widget-name">{PROFILE.name}</b>
              <span className="widget-role">{PROFILE.role} · {PROFILE.location}</span>
              <span className="widget-status">● Open to work</span>
            </div>
            <div className="widget-actions">
              <button className="xpbtn" onClick={() => openApp('about')}>About me</button>
              <a className="xpbtn" href={PROFILE.resume} download="Pranay-Bhalsod-Resume.pdf">Résumé</a>
              <button className="xpbtn" onClick={() => openApp('contact')}>Get in touch</button>
            </div>
          </section>
        )}

        <nav className="dicons" aria-label="Desktop">
          {Object.entries(APPS).map(([id, app]) => {
            const Icon = APP_ICONS[id];
            return (
              <button key={id} className="dicon" onClick={() => openApp(id)}>
                <Icon />
                <span>{app.label}</span>
              </button>
            );
          })}
          <a className="dicon" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon />
            <span>LinkedIn</span>
          </a>
        </nav>

        {/* Stable DOM order (only z-index changes) so pointer capture survives a focus change. */}
        {Object.keys(APPS).map((id) => {
          const w = wins[id];
          if (!w || w.min) return null;
          const app = APPS[id];
          const C = app.C;
          const s = sizeFor(app, vp);
          // Re-fit on resize/rotation: keep part of the window reachable.
          const x = clamp(w.x, 80 - s.w, vp.w - 80);
          const y = clamp(w.y, 0, deskH - 40);
          return (
            <Window
              key={id}
              id={id}
              title={app.title}
              x={x}
              y={y}
              width={s.w}
              height={s.h}
              maxHeight={deskH - y - 8}
              bounds={{ w: vp.w, h: deskH }}
              z={10 + z.indexOf(id)}
              active={id === top}
              maximized={w.max}
              compact={vp.compact}
              onFocus={() => focus(id)}
              onMove={(nx, ny) => patch(id, { x: nx, y: ny })}
              onMinimize={() => patch(id, { min: true })}
              onMaximize={() => patch(id, { max: !w.max })}
              onClose={() => close(id)}
            >
              <C openApp={openApp} payload={w.payload} />
            </Window>
          );
        })}
      </main>

      {startOpen && (
        <div className="startmenu" role="menu" aria-label="Start menu">
          <div className="sm-head">
            <span className="sm-avatar">PB</span>
            {PROFILE.name}
          </div>
          <div className="sm-cols">
            <div className="sm-left">
              {Object.entries(APPS).map(([id, app]) => {
                const Icon = APP_ICONS[id];
                return (
                  <button key={id} className="sm" role="menuitem" onClick={() => openApp(id)}>
                    <Icon size={24} />
                    {id === 'about' || id === 'projects' ? <b>{app.label}</b> : app.label}
                  </button>
                );
              })}
            </div>
            <div className="sm-right">
              <a className="sm" role="menuitem" href={PROFILE.github} target="_blank" rel="noreferrer"><b>GitHub profile</b></a>
              <a className="sm" role="menuitem" href={PROFILE.linkedin} target="_blank" rel="noreferrer"><b>LinkedIn</b></a>
              <a className="sm" role="menuitem" href={PROFILE.resume} download="Pranay-Bhalsod-Resume.pdf"><b>Download résumé</b></a>
              <a className="sm" role="menuitem" href={`mailto:${PROFILE.email}`}>Email me</a>
              <a className="sm" role="menuitem" href={PROFILE.phoneHref}>Call {PROFILE.phone}</a>
            </div>
          </div>
          <div className="sm-foot">
            <button onClick={() => setStartOpen(false)}>Log Off</button>
          </div>
        </div>
      )}

      {tip && !vp.compact && (
        <div className="balloon" role="status">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <b>Welcome to PranayOS</b>
            <button className="balloon-x" onClick={() => setTip(false)} aria-label="Dismiss tip">×</button>
          </div>
          Drag windows by their title bars. Open anything from the desktop icons or the start button.
        </div>
      )}

      <footer className="taskbar">
        <button className="startbtn" aria-expanded={startOpen} aria-haspopup="menu" onClick={() => setStartOpen((o) => !o)}>
          <LogoMark size={22} />
          start
        </button>
        <div className="tasks">
          {Object.keys(APPS).filter((id) => wins[id]).map((id) => {
            const Icon = APP_ICONS[id];
            return (
              <button
                key={id}
                className={`task ${id === top ? 'on' : ''}`}
                onClick={() => taskClick(id)}
                aria-pressed={id === top}
                aria-label={APPS[id].label}
              >
                <Icon size={18} />
                <span className="task-label">{APPS[id].label}</span>
              </button>
            );
          })}
        </div>
        <div className="tray">
          <span className="tray-status">Open to work</span>
          <Clock />
        </div>
      </footer>
    </div>
  );
}
