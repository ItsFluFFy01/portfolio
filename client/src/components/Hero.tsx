import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Award, Briefcase, ChevronDown, Database, Download, GraduationCap, Sparkles } from "lucide-react";
import { cvProfiles, profile } from "../data/portfolioData";
import type { CvProfile, DomainKey, Lang, RoutePath } from "../types";

interface HeroProps {
  lang: Lang;
  track: DomainKey;
  onTrack: (t: DomainKey) => void;
  onPreview: (cv: CvProfile, cl: Lang) => void;
  onNavigate?: (path: RoutePath) => void;
}

const STATS_DATA = [
  {
    icon: Database,
    num: "14+",
    label: { fr: "Projets", en: "Projects" },
  },
  {
    icon: Award,
    num: "8",
    label: { fr: "Certifications", en: "Certifications" },
  },
  {
    icon: Briefcase,
    num: "2+",
    label: { fr: "Stages", en: "Internships" },
  },
  {
    icon: GraduationCap,
    num: "Ingénieure en",
    label: { fr: "Devenir", en: "Making" },
  },
];

export default function Hero({ lang, onPreview, onNavigate }: HeroProps) {
  const [photoError, setPhotoError] = useState(false);
  const activeCv = cvProfiles[0];

  return (
    <section id="top" className="hero-reference">
      {/* Full-bleed coded background: radial ambient glows + bottom-left organic wave */}
      <div className="hero-light-bg" aria-hidden="true">
        <div className="hero-radial-glow primary" />
        <div className="hero-radial-glow secondary" />

        {/* Bottom-left violet-to-blue organic wave matching reference */}
        <motion.svg
          className="hero-bottom-wave"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <defs>
            <linearGradient id="heroWaveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.65" />
              <stop offset="32%" stopColor="#4f46e5" stopOpacity="0.45" />
              <stop offset="68%" stopColor="#2563eb" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#070a18" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,120 C160,110 280,210 470,255 C660,300 840,260 1080,295 C1240,318 1360,308 1440,292 L1440,320 L0,320 Z"
            fill="url(#heroWaveGrad)"
          />
        </motion.svg>
      </div>

      <div className="hero-grid-container">
        {/* LEFT COLUMN: Eyebrow + PFE Status + Name + Role + Pitch + CTAs */}
        <div className="hero-left-col">
          <motion.div
            className="hero-badges-row"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-eyebrow-pill">
              <Sparkles size={12} className="eyebrow-sparkle" />
              <span>
                {lang === "fr"
                  ? "Étudiante en Ingénierie · ENSAJ"
                  : "Engineering Student · ENSAJ"}
              </span>
            </div>

            <div className="hero-pfe-pill">
              <span className="pfe-pulse-dot" aria-hidden="true" />
              <span>
                {lang === "fr"
                  ? "À la recherche d'un stage PFE"
                  : "Seeking a PFE Internship"}
              </span>
            </div>
          </motion.div>

          <motion.h1
            className="hero-main-heading"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            Lamyae{" "}
            <span className="hero-name-gradient">Misbah</span>
          </motion.h1>

          <motion.h2
            className="hero-role-title"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Data Engineer <span className="hero-role-accent">&amp; AI</span> Developer
          </motion.h2>

          <motion.p
            className="hero-pitch"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {lang === "fr"
              ? "Passionnée par la Data, l'IA et l'innovation, je conçois des solutions intelligentes et performantes pour relever les défis de demain."
              : "Passionate about Data, AI, and innovation, engineering intelligent and robust systems to solve tomorrow's complex challenges."}
          </motion.p>

          <motion.div
            className="hero-actions-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="/projects"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("/projects");
                }
              }}
              className="hero-btn-primary"
            >
              <span className="code-brackets">&lt;/&gt;</span>
              <span>{lang === "fr" ? "Découvrir mon travail" : "Explore my work"}</span>
              <ArrowRight size={16} />
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => onPreview(activeCv, lang)}
              className="hero-btn-secondary"
            >
              <Download size={15} />
              <span>{lang === "fr" ? "Télécharger mon CV" : "Download CV"}</span>
            </motion.button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Coded SVG/CSS Backdrop animates FIRST, then transparent lamyae.png enters on top */}
        <div className="hero-right-col">
          {/* Coded vector & luminous backdrop behind the portrait */}
          <div className="hero-visual-backdrop" aria-hidden="true">
            <motion.div
              className="hero-gradient-orb top-orb"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 0.65, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.div
              className="hero-gradient-orb side-orb"
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 0.7, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Organic purple-to-electric-blue crescent blob + tilted orbital ellipse */}
            <svg
              className="hero-backdrop-svg"
              viewBox="0 0 560 560"
              fill="none"
            >
              <defs>
                <linearGradient id="blobGrad" x1="15%" y1="85%" x2="88%" y2="12%">
                  <stop offset="0%" stopColor="#6d28d9" stopOpacity="0.95" />
                  <stop offset="45%" stopColor="#4f46e5" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0.95" />
                </linearGradient>
                <linearGradient id="blobGlowGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.35" />
                </linearGradient>
                <linearGradient id="orbitGrad" x1="0%" y1="80%" x2="100%" y2="20%">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#6366f1" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.9" />
                </linearGradient>
              </defs>

              {/* Soft outer ambient aura */}
              <motion.path
                d="M115,470 C40,395 65,260 185,180 C295,105 445,70 485,140 C525,210 470,350 355,445 C255,525 165,520 115,470 Z"
                fill="url(#blobGlowGrad)"
                filter="blur(24px)"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.75, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Main solid organic violet-blue shape behind portrait */}
              <motion.path
                className="hero-organic-blob"
                d="M130,455 C68,390 95,275 205,198 C305,128 438,95 472,155 C506,215 452,338 345,425 C255,498 175,500 130,455 Z"
                fill="url(#blobGrad)"
                initial={{ opacity: 0, scale: 0.78, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "290px 300px" }}
              />

              {/* Subtle diagonal light sweep */}
              <motion.path
                d="M-40,510 Q260,395 580,85"
                stroke="url(#orbitGrad)"
                strokeWidth="1"
                strokeOpacity="0.28"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              />

              {/* Crisp tilted orbital ellipse around the portrait */}
              <motion.ellipse
                cx="285"
                cy="300"
                rx="238"
                ry="98"
                transform="rotate(-26 285 300)"
                stroke="url(#orbitGrad)"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>

            {/* Crisp 4-point star sparkles */}
            <motion.svg
              className="hero-star star-1"
              viewBox="0 0 24 24"
              fill="currentColor"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.55 }}
            >
              <path d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z" />
            </motion.svg>
            <motion.svg
              className="hero-star star-2"
              viewBox="0 0 24 24"
              fill="currentColor"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.65 }}
            >
              <path d="M12 1 L14.2 9.8 L23 12 L14.2 14.2 L12 23 L9.8 14.2 L1 12 L9.8 9.8 Z" />
            </motion.svg>
          </div>

          {/* Transparent Portrait (/pics/lamyae.png) enters AFTER the background animation */}
          <motion.div
            className="hero-portrait-frame"
            initial={{ opacity: 0, y: 28, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
          >
            {!photoError ? (
              <img
                src="/pics/lamyae.png"
                alt={profile.name}
                className="hero-portrait-img"
                onError={() => setPhotoError(true)}
              />
            ) : (
              <img
                src="/pics/photo.jpg"
                alt={profile.name}
                className="hero-portrait-img fallback-photo"
              />
            )}
          </motion.div>
        </div>
      </div>

      {/* BOTTOM RIBBON: Floating Glassmorphic Stats Bar overlapping portrait base */}
      <motion.div
        className="hero-stats-ribbon"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="stats-ribbon-inner">
          {STATS_DATA.map((st, i) => {
            const Icon = st.icon;
            return (
              <motion.div
                key={i}
                className="stats-col-item"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -2 }}
                transition={{ delay: 0.62 + i * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="stats-icon-wrap">
                  <Icon size={20} />
                </div>
                <div className="stats-text-block">
                  <span className="stats-main-num">{st.num}</span>
                  <span className="stats-sub-label">{st.label[lang]}</span>
                </div>
                {i < STATS_DATA.length - 1 && <div className="stats-divider" />}
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Interactive animated mouse scroll indicator */}
      <div className="hero-mouse-scroll">
        <div className="mouse-icon">
          <span className="mouse-wheel" />
        </div>
        <ChevronDown size={14} className="mouse-arrow-down" />
      </div>

      {/* Tech Dots Grid in bottom-right corner */}
      <div className="hero-corner-dots" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, idx) => (
          <span key={idx} className="dot" />
        ))}
      </div>
    </section>
  );
}
