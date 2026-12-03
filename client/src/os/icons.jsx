import { useId } from 'react';

// Small hand-drawn icons for desktop, title bars, taskbar and Start menu.
const S = { 'aria-hidden': true, viewBox: '0 0 32 32' };

export function ComputerIcon({ size = 36 }) {
  return (
    <svg {...S} width={size} height={size}>
      <rect x="3" y="4" width="26" height="18" rx="2" fill="#9cc3f5" stroke="#1b4f9c" strokeWidth="1.5" />
      <rect x="6" y="7" width="20" height="12" fill="#2d6bd3" />
      <path d="M12 22h8l2 5H10z" fill="#c9c5b8" stroke="#6b675c" />
    </svg>
  );
}

export function FolderIcon({ size = 36 }) {
  return (
    <svg {...S} width={size} height={size}>
      <path d="M2 8h10l3 3h15v16H2z" fill="#f7d774" stroke="#b8860b" strokeWidth="1.5" />
      <path d="M2 13h28v14H2z" fill="#fbe59a" stroke="#b8860b" strokeWidth="1.5" />
    </svg>
  );
}

export function DocIcon({ size = 36 }) {
  return (
    <svg {...S} width={size} height={size}>
      <path d="M7 3h13l6 6v20H7z" fill="#fff" stroke="#5a6e8c" strokeWidth="1.5" />
      <path d="M11 13h11M11 17h11M11 21h8" stroke="#2d6bd3" strokeWidth="1.5" />
    </svg>
  );
}

export function SkillsIcon({ size = 36 }) {
  return (
    <svg {...S} width={size} height={size}>
      <rect x="3" y="4" width="26" height="24" rx="2" fill="#e4eefb" stroke="#2d5fa8" strokeWidth="1.5" />
      <path d="M9 9v14M16 9v14M23 9v14" stroke="#5a6e8c" strokeWidth="1.5" />
      <rect x="6" y="12" width="6" height="4" fill="#3c9e3c" />
      <rect x="13" y="17" width="6" height="4" fill="#e8862e" />
      <rect x="20" y="10" width="6" height="4" fill="#2d6bd3" />
    </svg>
  );
}

export function MailIcon({ size = 36 }) {
  return (
    <svg {...S} width={size} height={size}>
      <rect x="3" y="7" width="26" height="18" rx="2" fill="#fff8dc" stroke="#8a6d1f" strokeWidth="1.5" />
      <path d="M3 8l13 10 13-10" fill="none" stroke="#8a6d1f" strokeWidth="1.5" />
    </svg>
  );
}

export function NotepadIcon({ size = 36 }) {
  return (
    <svg {...S} width={size} height={size}>
      <path d="M6 4h20v24H6z" fill="#fff" stroke="#5a6e8c" strokeWidth="1.5" />
      <path d="M6 4h20v4H6z" fill="#2d6bd3" />
      <path d="M10 13h12M10 17h12M10 21h9" stroke="#8a8a8a" strokeWidth="1.3" />
    </svg>
  );
}

export function GlobeIcon({ size = 36 }) {
  return (
    <svg {...S} width={size} height={size}>
      <circle cx="16" cy="16" r="12" fill="#5fa8f0" stroke="#1b4f9c" strokeWidth="1.5" />
      <path d="M4 16h24M16 4c-5 6-5 18 0 24M16 4c5 6 5 18 0 24" fill="none" stroke="#fff" strokeWidth="1.3" />
    </svg>
  );
}

export function LinkedInIcon({ size = 36 }) {
  return (
    <svg {...S} width={size} height={size}>
      <rect x="3" y="3" width="26" height="26" rx="4" fill="#0a66c2" />
      <path d="M9 13v10M9 9v.5M14 23v-10M14 17c0-2.5 1.6-4 3.8-4S21 14.5 21 17v6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </svg>
  );
}

// PranayOS logo: a small XP window with a ">_" prompt.
export function LogoMark({ size = 20 }) {
  const id = `lg${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3C8CFF" />
          <stop offset="1" stopColor="#0050EE" />
        </linearGradient>
      </defs>
      <rect x="3.5" y="6.5" width="57" height="51" rx="7" fill="#ECE9D8" stroke="#0831D9" strokeWidth={size < 40 ? 4 : 3} />
      <path d="M3.5 13.5a7 7 0 0 1 7-7h43a7 7 0 0 1 7 7V21H3.5Z" fill={`url(#${id})`} />
      {size >= 32 && <rect x="47" y="9.5" width="9" height="8" rx="2" fill="#E2512E" stroke="#fff" strokeWidth="1" />}
      <path d="M14 30L22.5 37.5L14 45" stroke="#0B3A9C" strokeWidth={size < 40 ? 6 : 5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="27" y="41" width="17" height={size < 40 ? 6 : 5} rx="1.5" fill="#FF8A3D" />
    </svg>
  );
}

export const APP_ICONS = {
  about: ComputerIcon,
  projects: FolderIcon,
  resume: DocIcon,
  skills: SkillsIcon,
  contact: MailIcon,
  news: NotepadIcon,
  github: GlobeIcon,
};
