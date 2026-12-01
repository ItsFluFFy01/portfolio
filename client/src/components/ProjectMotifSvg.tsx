import type { ProjectMotif } from "../utils/projectThemes";

export default function ProjectMotifSvg({ motif }: { motif: ProjectMotif }) {
  switch (motif) {
    case "waveform":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="project-motif-bg" aria-hidden="true">
          <path d="M10 60 H26 L36 32 L48 88 L60 22 L72 96 L84 42 L94 60 H110" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
        </svg>
      );
    case "aura":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="project-motif-bg" aria-hidden="true">
          <circle cx="60" cy="60" r="18" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="60" cy="60" r="34" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="60" cy="60" r="50" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "hex":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="project-motif-bg" aria-hidden="true">
          <polygon points="60,12 102,36 102,84 60,108 18,84 18,36" stroke="currentColor" strokeWidth="2.5" />
          <polygon points="60,30 86,45 86,75 60,90 34,75 34,45" stroke="currentColor" strokeWidth="2" />
          <circle cx="60" cy="60" r="6" fill="currentColor" />
        </svg>
      );
    case "ring":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="project-motif-bg" aria-hidden="true">
          <circle cx="60" cy="60" r="40" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="60" cy="20" r="6" fill="currentColor" />
          <circle cx="95" cy="40" r="6" fill="currentColor" />
          <circle cx="95" cy="80" r="6" fill="currentColor" />
          <circle cx="60" cy="100" r="6" fill="currentColor" />
          <circle cx="25" cy="80" r="6" fill="currentColor" />
          <circle cx="25" cy="40" r="6" fill="currentColor" />
        </svg>
      );
    case "pipeline":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="project-motif-bg" aria-hidden="true">
          <rect x="12" y="48" width="22" height="24" rx="5" stroke="currentColor" strokeWidth="2.5" />
          <rect x="49" y="24" width="22" height="24" rx="5" stroke="currentColor" strokeWidth="2.5" />
          <rect x="49" y="72" width="22" height="24" rx="5" stroke="currentColor" strokeWidth="2.5" />
          <rect x="86" y="48" width="22" height="24" rx="5" stroke="currentColor" strokeWidth="2.5" />
          <path d="M34 60 H49 M71 36 L86 55 M71 84 L86 65" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "warehouse":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="project-motif-bg" aria-hidden="true">
          <ellipse cx="60" cy="30" rx="34" ry="11" stroke="currentColor" strokeWidth="2.5" />
          <path d="M26 30 V88 C26 94 41 99 60 99 C79 99 94 94 94 88 V30" stroke="currentColor" strokeWidth="2.5" />
          <path d="M26 50 C26 56 41 61 60 61 C79 61 94 56 94 50" stroke="currentColor" strokeWidth="2" />
          <path d="M26 70 C26 76 41 81 60 81 C79 81 94 76 94 70" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="project-motif-bg" aria-hidden="true">
          <rect x="20" y="64" width="16" height="34" rx="4" stroke="currentColor" strokeWidth="2.5" />
          <rect x="48" y="42" width="16" height="56" rx="4" stroke="currentColor" strokeWidth="2.5" />
          <rect x="76" y="22" width="16" height="76" rx="4" stroke="currentColor" strokeWidth="2.5" />
          <path d="M18 46 L48 26 L76 14 L100 22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "mobile":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="project-motif-bg" aria-hidden="true">
          <rect x="34" y="14" width="52" height="92" rx="12" stroke="currentColor" strokeWidth="2.5" />
          <line x1="50" y1="24" x2="70" y2="24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="60" cy="92" r="4" fill="currentColor" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="project-motif-bg" aria-hidden="true">
          <path d="M60 16 L96 30 V58 C96 81 79 97 60 105 C41 97 24 81 24 58 V30 Z" stroke="currentColor" strokeWidth="2.5" />
          <path d="M44 60 L55 71 L77 48" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 120" fill="none" className="project-motif-bg" aria-hidden="true">
          <rect x="22" y="22" width="76" height="76" rx="18" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="60" cy="60" r="18" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
        </svg>
      );
  }
}
