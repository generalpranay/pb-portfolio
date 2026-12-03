import { useEffect, useState } from 'react';
import { FolderIcon } from '../os/icons.jsx';
import { PROFILE, PROJECTS } from '../data/portfolio.js';

export default function ProjectsApp({ openApp, payload }) {
  const [selected, setSelected] = useState(payload?.id ?? null);

  // Another window (e.g. Skills) can open a specific project: payload = { id, at }.
  useEffect(() => { if (payload?.id) setSelected(payload.id); }, [payload]);

  const p = PROJECTS.find((x) => x.id === selected);

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 8px', borderBottom: '1px solid #d0d0bf', flexWrap: 'wrap', flexShrink: 0 }}>
        <button className="xpbtn" onClick={() => setSelected(null)} disabled={!p} style={{ padding: '4px 10px' }}>
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="7" fill={p ? '#3c9e3c' : '#9a9a9a'} />
            <path d="M9.5 4.5L6 8l3.5 3.5" stroke="#fff" strokeWidth="2" fill="none" />
          </svg>
          Back
        </button>
        <div style={{ flex: 1, minWidth: 180, background: '#fff', border: '1px solid #7f9db9', padding: '4px 8px', fontSize: 12 }}>
          <span className="muted">Address</span>&nbsp;&nbsp;C:\Pranay\My Projects{p ? `\\${p.title}` : ''}
        </div>
      </div>

      <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        <aside className="xp-side">
          <div className="xp-box">
            <h3>Project Tasks</h3>
            <div>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">View on GitHub</a>
              <button className="linkbtn" onClick={() => openApp('skills', { tab: 'projects', at: Date.now() })}>See skills by project</button>
              <button className="linkbtn" onClick={() => openApp('resume')}>Open résumé</button>
              <button className="linkbtn" onClick={() => openApp('contact')}>Email me about a project</button>
            </div>
          </div>
          <div className="xp-box">
            <h3>Details</h3>
            <div>{PROJECTS.length} projects<br />Web, mobile, backend, data &amp; AI</div>
          </div>
        </aside>

        <div className="wbody" style={{ background: '#fff', padding: 14 }}>
          {!p && (
            <div className="pgrid">
              {PROJECTS.map((x) => (
                <button key={x.id} className="pitem" onClick={() => setSelected(x.id)} onDoubleClick={() => setSelected(x.id)}>
                  <FolderIcon size={44} />
                  <b>{x.title}</b>
                  <span className="muted" style={{ fontSize: 11 }}>{x.period}</span>
                  {x.isNew && <span className="badge-new">NEW</span>}
                </button>
              ))}
            </div>
          )}

          {p && (
            <article>
              <p className="muted" style={{ margin: 0, fontSize: 12 }}>{p.type} · {p.org} · {p.period} · {p.status}</p>
              <h2 className="h-title" style={{ margin: '4px 0 10px' }}>{p.title}</h2>
              <p style={{ margin: '0 0 12px', lineHeight: 1.6 }}>{p.description}</p>
              <ul style={{ margin: '0 0 14px', paddingLeft: 20, lineHeight: 1.6 }}>
                {p.impact.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <div style={{ borderTop: '1px solid #d0d0bf', paddingTop: 10 }}>
                <b style={{ fontSize: 12 }}>Built with</b>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                  {p.tags.map((t) => (
                    <button key={t} className="chip" onClick={() => openApp('skills', { skill: t, at: Date.now() })} title={`See ${t} in Skills`}>{t}</button>
                  ))}
                </div>
              </div>
              {p.link && (
                <p style={{ marginTop: 14 }}>
                  <a className="xpbtn" href={p.link} target="_blank" rel="noreferrer">Open project</a>
                </p>
              )}
            </article>
          )}
        </div>
      </div>
      <div className="statusbar">
        <span>{p ? `${p.title} — ${p.period}` : `${PROJECTS.length} objects`}</span>
      </div>
    </>
  );
}
