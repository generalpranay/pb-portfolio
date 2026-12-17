import { EDUCATION, EXPERIENCE, PROFILE } from '../data/portfolio.js';

const H2 = { margin: '0 0 12px', font: 'bold 18px Arial, sans-serif', borderBottom: '2px solid #000', paddingBottom: 4 };
const ROW = { display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' };

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 2v8M4.5 6.5L8 10l3.5-3.5" stroke="#1f7a1f" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.5 11.5v2h11v-2" stroke="#333" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export default function ResumeApp({ openApp }) {
  return (
    <>
      <div className="menubar" aria-hidden="true">
        <span>File</span><span>Edit</span><span>View</span><span>Insert</span><span>Format</span><span>Help</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 8px', borderBottom: '1px solid #d0d0bf', flexShrink: 0, flexWrap: 'wrap' }}>
        <a className="xpbtn" href={PROFILE.resume} download="Pranay-Bhalsod-Resume.pdf">
          <DownloadIcon />
          Download PDF
        </a>
        <a className="xpbtn" href={PROFILE.resume} target="_blank" rel="noreferrer">Open in new tab</a>
        <span className="muted" style={{ fontSize: 11 }}>2 pages · PDF</span>
      </div>
      <div className="wbody resume-wrap" style={{ background: '#ababab', padding: 14 }}>
        <div className="paper" style={{ background: '#fff', maxWidth: 600, margin: '0 auto', padding: '28px 32px', boxShadow: '2px 2px 6px rgba(0,0,0,.35)', fontFamily: "'Times New Roman', Georgia, serif", fontSize: 14, lineHeight: 1.5 }}>
          <h2 style={{ margin: 0, font: 'bold 24px Arial, sans-serif' }}>{PROFILE.name}</h2>
          <p style={{ margin: '2px 0 20px', fontSize: 13 }}>
            {PROFILE.role} · {PROFILE.location} · <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> · <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>

          <h3 style={H2}>Experience</h3>
          {EXPERIENCE.map((e) => (
            <div key={e.company} style={{ marginBottom: 14 }}>
              <div style={ROW}><b>{e.role} — {e.company}</b><span>{e.period}</span></div>
              <i>{e.type}</i>
              {e.bullets.length > 0 && (
                <ul style={{ margin: '4px 0 0', paddingLeft: 20 }}>
                  {e.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
            </div>
          ))}

          <h3 style={{ ...H2, marginTop: 20 }}>Education</h3>
          <div style={ROW}><b>{EDUCATION.title} — SAIT</b><span>{EDUCATION.period}</span></div>
          <p style={{ margin: '2px 0 0' }}>{EDUCATION.detail}</p>

          <h3 style={{ ...H2, marginTop: 20 }}>Projects &amp; skills</h3>
          <p style={{ margin: 0 }}>
            See <button className="linkbtn" onClick={() => openApp('projects')}>My Projects</button> and{' '}
            <button className="linkbtn" onClick={() => openApp('skills')}>Skills</button> for the full list.
          </p>
          <p style={{ margin: '20px 0 0', textAlign: 'center' }}>
            <a className="xpbtn" href={PROFILE.resume} download="Pranay-Bhalsod-Resume.pdf" style={{ fontFamily: 'Tahoma, sans-serif' }}>
              <DownloadIcon />
              Download the full résumé (PDF)
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
