import { useEffect, useState } from 'react';
import { PROJECTS, SKILL_TABS, projectsForSkill } from '../data/portfolio.js';

const TABS = [...SKILL_TABS, { id: 'projects', label: 'By project' }];

function tabForSkill(name) {
  return SKILL_TABS.find((t) => t.skills.some((s) => s.name === name))?.id;
}

export default function SkillsApp({ openApp, payload }) {
  const [tab, setTab] = useState('languages');
  const [highlight, setHighlight] = useState(null);

  // Opened from another window: jump to a tab or a specific skill.
  useEffect(() => {
    if (!payload) return;
    if (payload.skill) {
      const t = tabForSkill(payload.skill);
      if (t) { setTab(t); setHighlight(payload.skill); }
    } else if (payload.tab) {
      setTab(payload.tab);
      setHighlight(null);
    }
  }, [payload]);

  useEffect(() => {
    if (!highlight) return;
    document.getElementById(`skill-${highlight}`)?.scrollIntoView({ block: 'nearest' });
  }, [highlight, tab]);

  const openProject = (id) => openApp('projects', { id, at: Date.now() });
  const jumpToSkill = (name) => {
    const t = tabForSkill(name);
    if (t) { setTab(t); setHighlight(name); }
  };

  const current = SKILL_TABS.find((t) => t.id === tab);
  const totalSkills = SKILL_TABS.reduce((n, t) => n + t.skills.length, 0);

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Skill categories">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls="skills-panel"
            className="tab"
            onClick={() => { setTab(t.id); setHighlight(null); }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="tabpanel" role="tabpanel" id="skills-panel" aria-labelledby={`tab-${tab}`}>
        {current && (
          <>
            <p className="muted" style={{ margin: '0 0 12px', fontSize: 12 }}>
              {current.skills.length} of {totalSkills} skills · click a project to open it
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {current.skills.map((s) => {
                const used = projectsForSkill(s.name);
                const on = highlight === s.name;
                return (
                  <div
                    key={s.name}
                    id={`skill-${s.name}`}
                    className="skill-row"
                    style={{
                      display: 'grid', gridTemplateColumns: 'minmax(150px, 200px) minmax(0, 1fr)', gap: 10,
                      padding: '8px 10px', border: `1px solid ${on ? '#e68b2c' : '#e2e2da'}`,
                      background: on ? '#fff4e5' : '#fff', borderRadius: 3,
                    }}
                  >
                    <div>
                      <b style={{ color: '#215dc6' }}>{s.name}</b>
                      {used.length > 0 && (
                        <div className="muted" style={{ fontSize: 11 }}>{used.length} project{used.length > 1 ? 's' : ''}</div>
                      )}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                      {used.map((p) => (
                        <button key={p.id} className="chip" onClick={() => openProject(p.id)}>{p.title}</button>
                      ))}
                      {s.note && <span style={{ fontSize: 12 }}>{s.note}</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {tab === 'projects' && (
          <>
            <p className="muted" style={{ margin: '0 0 12px', fontSize: 12 }}>
              Every project and the skills it used · click a skill to see where else I used it
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {PROJECTS.map((p) => (
                <div key={p.id} style={{ padding: '8px 10px', border: '1px solid #e2e2da', background: '#fff', borderRadius: 3 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
                    <button className="linkbtn" style={{ fontWeight: 'bold' }} onClick={() => openProject(p.id)}>{p.title}</button>
                    <span className="muted" style={{ fontSize: 11 }}>{p.period}</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {p.tags.map((t) => (
                      <button key={t} className="chip" onClick={() => jumpToSkill(t)}>{t}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
