import { useCallback, useEffect, useState } from 'react';
import Window from './Window.jsx';
import { APP_ICONS, LinkedInIcon, LogoMark } from './icons.jsx';
import { PROFILE } from '../data/portfolio.js';
import AboutApp from '../apps/AboutApp.jsx';
import NotepadApp from '../apps/NotepadApp.jsx';
import ProjectsApp from '../apps/ProjectsApp.jsx';
import ResumeApp from '../apps/ResumeApp.jsx';
import SkillsApp from '../apps/SkillsApp.jsx';
import ContactApp from '../apps/ContactApp.jsx';
import GithubApp from '../apps/GithubApp.jsx';

// id → window defaults. Order here is the desktop icon order.
const APPS = {
  about:    { label: 'About Me',      title: 'About Me — System Properties',  x: 130, y: 26, w: 560, h: undefined, C: AboutApp },
  projects: { label: 'My Projects',   title: 'C:\\Pranay\\My Projects',       x: 170, y: 40, w: 840, h: 580, C: ProjectsApp },
  resume:   { label: 'Résumé.doc',    title: 'Résumé.doc — WordPad',          x: 250, y: 20, w: 680, h: 600, C: ResumeApp },
  skills:   { label: 'Skills',        title: 'Control Panel — Skills',        x: 320, y: 46, w: 760, h: 580, C: SkillsApp },
  contact:  { label: 'Get in touch',  title: 'New Message — Get in touch',    x: 420, y: 50, w: 580, h: undefined, C: ContactApp },
  github:   { label: 'GitHub',        title: 'github.com/generalpranay — Internet', x: 300, y: 70, w: 780, h: 540, C: GithubApp },
  news:     { label: 'whats-new.txt', title: 'whats-new.txt — Notepad',       x: 720, y: 60, w: 470, h: undefined, C: NotepadApp },
};

const isPhone = () => window.matchMedia('(max-width: 760px)').matches;

function fitPos(def) {
  const maxX = Math.max(100, window.innerWidth - def.w - 12);
  return { x: Math.min(def.x, maxX), y: def.y };
}

function initialState() {
  const fromHash = window.location.hash.replace('#', '');
  const ids = APPS[fromHash] ? [fromHash] : isPhone() ? ['about'] : ['news', 'about'];
  const wins = {};
  ids.forEach((id) => { wins[id] = { ...fitPos(APPS[id]), min: false, max: false, payload: null }; });
  return { wins, z: ids };
}

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  return (
    <time dateTime={now.toISOString()}>
      {now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
    </time>
  );
}

export default function Desktop() {
  const [{ wins, z }, setOS] = useState(initialState);
  const [startOpen, setStartOpen] = useState(false);
  const [tip, setTip] = useState(true);

  const visible = z.filter((id) => wins[id] && !wins[id].min);
  const top = visible[visible.length - 1];

  const focus = useCallback((id) => {
    setOS((s) => {
      if (!s.wins[id]) return s;
      if (s.z[s.z.length - 1] === id && !s.wins[id].min) return s;
      return { wins: { ...s.wins, [id]: { ...s.wins[id], min: false } }, z: [...s.z.filter((x) => x !== id), id] };
    });
  }, []);

  const openApp = useCallback((id, payload = null) => {
    setStartOpen(false);
    setOS((s) => {
      const existing = s.wins[id];
      const win = existing
        ? { ...existing, min: false, payload: payload ?? existing.payload }
        : { ...fitPos(APPS[id]), min: false, max: false, payload };
      return { wins: { ...s.wins, [id]: win }, z: [...s.z.filter((x) => x !== id), id] };
    });
  }, []);

  const patch = (id, p) => setOS((s) => ({ ...s, wins: { ...s.wins, [id]: { ...s.wins[id], ...p } } }));
  const close = (id) => setOS((s) => {
    const { [id]: _gone, ...rest } = s.wins;
    return { wins: rest, z: s.z.filter((x) => x !== id) };
  });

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
    <div className="os">
      <div className="os-wall" aria-hidden="true" />
      <h1 className="sr-only">{PROFILE.name}, {PROFILE.role} in {PROFILE.location}</h1>

      <main className="os-desk" onPointerDown={() => startOpen && setStartOpen(false)}>
        <nav className="dicons" aria-label="Desktop">
          {Object.entries(APPS).map(([id, app]) => {
            const Icon = APP_ICONS[id];
            return (
              <button key={id} className="dicon" onClick={() => openApp(id)} onDoubleClick={() => openApp(id)}>
                <Icon />
                {app.label}
              </button>
            );
          })}
          <a className="dicon" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon />
            LinkedIn
          </a>
        </nav>

        {/* Stable DOM order (only z-index changes) so pointer capture survives a focus change. */}
        {Object.keys(APPS).map((id) => {
          const w = wins[id];
          const i = z.indexOf(id);
          if (!w || w.min) return null;
          const app = APPS[id];
          const C = app.C;
          return (
            <Window
              key={id}
              id={id}
              title={app.title}
              x={w.x}
              y={w.y}
              width={app.w}
              height={app.h}
              z={10 + i}
              active={id === top}
              maximized={w.max}
              onFocus={() => focus(id)}
              onMove={(x, y) => patch(id, { x, y })}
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
              <a className="sm" role="menuitem" href={`mailto:${PROFILE.email}`}>Email me</a>
              <a className="sm" role="menuitem" href={PROFILE.phoneHref}>Call {PROFILE.phone}</a>
            </div>
          </div>
          <div className="sm-foot">
            <button onClick={() => setStartOpen(false)}>Log Off</button>
          </div>
        </div>
      )}

      {tip && (
        <div className="balloon hide-sm" role="status">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <b>Welcome to PranayOS</b>
            <button className="balloon-x" onClick={() => setTip(false)} aria-label="Dismiss tip">×</button>
          </div>
          Drag windows by their title bars. Open anything from the desktop icons or the start button.
        </div>
      )}

      <footer className="taskbar">
        <button
          className="startbtn"
          aria-expanded={startOpen}
          aria-haspopup="menu"
          onClick={() => setStartOpen((o) => !o)}
        >
          <LogoMark size={22} />
          start
        </button>
        <div className="tasks">
          {Object.keys(APPS).filter((id) => wins[id]).map((id) => {
            const Icon = APP_ICONS[id];
            return (
              <button key={id} className={`task ${id === top ? 'on' : ''}`} onClick={() => taskClick(id)} aria-pressed={id === top}>
                <Icon size={16} />
                <span>{APPS[id].label}</span>
              </button>
            );
          })}
        </div>
        <div className="tray">
          <span className="hide-sm">Open to work</span>
          <Clock />
        </div>
      </footer>
    </div>
  );
}
