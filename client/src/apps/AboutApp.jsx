import { PROFILE } from '../data/portfolio.js';

export default function AboutApp({ openApp }) {
  return (
    <div className="wbody" style={{ padding: 16 }}>
      <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
        <div
          aria-hidden="true"
          style={{
            width: 110, height: 110, borderRadius: 6, border: '3px solid #fff', boxShadow: '0 0 0 1px #7f9db9',
            background: 'linear-gradient(135deg, #2d6bd3, #0b3a8c)', color: '#fff', display: 'grid', placeItems: 'center',
            font: "bold 40px 'Trebuchet MS', sans-serif",
          }}
        >
          PB
        </div>
        <div style={{ flex: 1, minWidth: 220 }}>
          <h2 className="h-title" style={{ fontSize: 22 }}>{PROFILE.name}</h2>
          <p style={{ margin: '4px 0 10px', fontSize: 14 }}>{PROFILE.role} · {PROFILE.location}</p>
          <p style={{ margin: 0, lineHeight: 1.55 }}>{PROFILE.summary}</p>
        </div>
      </div>

      <fieldset style={{ margin: '16px 0 0', border: '1px solid #d0d0bf', borderRadius: 4, padding: '10px 14px' }}>
        <legend style={{ color: '#0046d5', padding: '0 4px' }}>System</legend>
        <dl className="facts" style={{ display: 'grid', gridTemplateColumns: '120px minmax(0, 1fr)', rowGap: 6, columnGap: 8, margin: 0, lineHeight: 1.4 }}>
          {PROFILE.facts.map(([k, v]) => (
            <div key={k} style={{ display: 'contents' }}>
              <dt className="muted">{k}</dt>
              <dd style={{ margin: 0 }}>
                {k === 'Status' ? <b style={{ color: '#1f7a1f' }}>● {v}</b> : v}
              </dd>
            </div>
          ))}
        </dl>
      </fieldset>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 14, flexWrap: 'wrap' }}>
        <button className="xpbtn" onClick={() => openApp('projects')}>View projects</button>
        <a className="xpbtn" href={PROFILE.resume} download="Pranay-Bhalsod-Resume.pdf">Download résumé</a>
        <button className="xpbtn" onClick={() => openApp('contact')}>Get in touch</button>
      </div>
    </div>
  );
}
