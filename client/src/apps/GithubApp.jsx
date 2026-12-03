import { useGithubRepos } from '../hooks/index.js';
import { PROFILE } from '../data/portfolio.js';

function fmt(iso) {
  return iso ? new Date(iso).toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric' }) : '';
}

export default function GithubApp() {
  const { data: repos, loading, error } = useGithubRepos();

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 8px', borderBottom: '1px solid #d0d0bf', flexShrink: 0 }}>
        <span className="muted" style={{ fontSize: 12 }}>Address</span>
        <div className="field" style={{ padding: '4px 8px', fontSize: 12 }}>{PROFILE.github}</div>
        <a className="xpbtn" href={PROFILE.github} target="_blank" rel="noreferrer" style={{ padding: '4px 12px' }}>Go</a>
      </div>
      <div className="wbody" style={{ background: '#fff', padding: 14 }}>
        <h2 className="h-title" style={{ fontSize: 18, marginBottom: 10 }}>Recent repositories</h2>
        {loading && <p className="muted">Loading repositories…</p>}
        {error && (
          <p>
            Couldn't load repositories right now.{' '}
            <a href={PROFILE.github} target="_blank" rel="noreferrer">Open my GitHub profile</a>.
          </p>
        )}
        {repos && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10 }}>
            {repos.map((r) => (
              <a
                key={r.id}
                href={r.url}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'block', padding: '10px 12px', border: '1px solid #c5d3ea', background: '#f6f9ff', textDecoration: 'none', color: '#000' }}
              >
                <b style={{ color: '#0b4fb0' }}>{r.name}</b>
                {r.description && <p style={{ margin: '6px 0', fontSize: 12, lineHeight: 1.45 }}>{r.description}</p>}
                <div className="muted" style={{ fontSize: 11, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {r.language && <span>{r.language}</span>}
                  {r.stars > 0 && <span>★ {r.stars}</span>}
                  {r.pushed && <span>Updated {fmt(r.pushed)}</span>}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
      <div className="statusbar"><span>{loading ? 'Opening page…' : 'Done'}</span></div>
    </>
  );
}
