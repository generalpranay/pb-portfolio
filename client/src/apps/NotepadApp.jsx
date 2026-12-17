import { NEWS } from '../data/portfolio.js';

export default function NotepadApp() {
  return (
    <>
      <div className="menubar" aria-hidden="true">
        <span>File</span><span>Edit</span><span>Format</span><span>View</span><span>Help</span>
      </div>
      <div
        className="wbody notepad"
        style={{
          background: '#fff', margin: '0 2px 2px', border: '1px solid #7f9db9', padding: '10px 12px',
          font: "13px/1.6 'Lucida Console', Consolas, monospace", whiteSpace: 'pre-wrap',
        }}
      >
        {NEWS}
      </div>
    </>
  );
}
