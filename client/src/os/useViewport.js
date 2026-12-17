import { useEffect, useState } from 'react';

// "Compact" = phones in portrait or landscape: windows become full-screen sheets.
export const COMPACT_QUERY = '(max-width: 640px), (max-height: 520px)';
export const TASKBAR_H = 40;

function read() {
  return {
    w: window.innerWidth,
    h: window.innerHeight,
    compact: window.matchMedia(COMPACT_QUERY).matches,
  };
}

/** Viewport size + compact flag, updated on resize and rotation. */
export function useViewport() {
  const [vp, setVp] = useState(read);
  useEffect(() => {
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setVp(read()));
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, []);
  return vp;
}
