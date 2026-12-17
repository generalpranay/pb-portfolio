import { useRef } from 'react';
import { APP_ICONS } from './icons.jsx';

/**
 * An XP-style window. Drag by the title bar (pointer capture, so it works with
 * mouse, pen and touch), double-click the title bar to maximize.
 * In compact mode (phones) it renders as a full-screen sheet with no dragging.
 */
export default function Window({
  id, title, x, y, width, height, maxHeight, z, active, maximized, compact, bounds,
  onFocus, onMove, onMinimize, onMaximize, onClose, children,
}) {
  const drag = useRef(null);
  const Icon = APP_ICONS[id];

  const onPointerDown = (e) => {
    if (e.button !== 0 || e.target.closest('button')) return;
    onFocus();
    if (maximized || compact) return;
    drag.current = { sx: e.clientX, sy: e.clientY, ox: x, oy: y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    // Keep at least 80px of the title bar on screen.
    const nx = Math.min(Math.max(d.ox + e.clientX - d.sx, 80 - width), bounds.w - 80);
    const ny = Math.min(Math.max(d.oy + e.clientY - d.sy, 0), bounds.h - 40);
    onMove(nx, ny);
  };
  const endDrag = () => { drag.current = null; };

  const cls = ['win', active ? '' : 'off', maximized ? 'max' : '', compact ? 'sheet' : ''].filter(Boolean).join(' ');
  const style = compact || maximized
    ? { zIndex: z }
    : { left: x, top: y, width, height, maxHeight, zIndex: z };

  return (
    <section className={cls} style={style} onPointerDownCapture={onFocus} role="dialog" aria-label={title}>
      <div
        className="tb"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={(e) => { if (!compact && !e.target.closest('button')) onMaximize(); }}
      >
        {Icon && <Icon size={16} />}
        <span className="tt">{title}</span>
        <button className="tbtn" onClick={onMinimize} aria-label={`Minimize ${title}`}>
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 8h6" stroke="#fff" strokeWidth="2" /></svg>
        </button>
        {!compact && (
          <button className="tbtn" onClick={onMaximize} aria-label={maximized ? `Restore ${title}` : `Maximize ${title}`}>
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
              {maximized
                ? <path d="M3 1h6v6M1 3h6v6H1z" stroke="#fff" strokeWidth="1.5" fill="none" />
                : <rect x="1" y="1" width="8" height="8" stroke="#fff" strokeWidth="1.8" fill="none" />}
            </svg>
          </button>
        )}
        <button className="tbtn x" onClick={onClose} aria-label={`Close ${title}`}>
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1l-8 8" stroke="#fff" strokeWidth="2" /></svg>
        </button>
      </div>
      {children}
    </section>
  );
}
