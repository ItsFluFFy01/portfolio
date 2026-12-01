import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Download, Menu, Moon, Sun, X } from "lucide-react";
import type { Lang, RoutePath, Theme } from "../types";
import { profile, uiCopy } from "../data/portfolioData";

interface NavbarProps {
  lang: Lang;
  onLang: (l: Lang) => void;
  theme: Theme;
  onTheme: () => void;
  route: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

export default function Navbar({ lang, onLang, theme, onTheme, route, onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const links: { path: RoutePath; label: string }[] = [
    { path: "/",           label: lang === "fr" ? "Accueil" : "Overview" },
    { path: "/projects",   label: uiCopy.nav.projects[lang] },
    { path: "/experience", label: uiCopy.nav.experience[lang] },
    { path: "/skills",     label: uiCopy.nav.skills[lang] },
    { path: "/cv",         label: "CV" },
    { path: "/contact",    label: uiCopy.nav.contact[lang] },
  ];

  const handleNav = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
    setOpen(false);
  };

  return (
    <nav className="nav">
      <div className="nav-inner">
        {/* Brand: Logo "LM" with blue gradient + Name */}
        <a href="/" onClick={(e) => handleNav(e, "/")} className="nav-brand">
          <span className="nav-logo">LM</span>
          <span className="nav-brand-name">{profile.name}</span>
        </a>

        {/* Central pill links exactly like the mock */}
        <div className="nav-center-pill">
          {links.map((l) => (
            <a
              key={l.path}
              href={l.path}
              data-active={route === l.path}
              onClick={(e) => handleNav(e, l.path)}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Right controls: Theme toggle + Dropdown language pill */}
        <div className="nav-right">
          <button
            className="icon-btn theme-toggle-btn"
            onClick={onTheme}
            aria-label="Toggle theme"
            title={theme === "dark" ? "Mode Clair" : "Mode Sombre"}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Elegant language selector like "FR v" in mock */}
          <div className="lang-dropdown-wrapper">
            <button
              type="button"
              className="lang-select-btn"
              onClick={() => setLangMenuOpen((v) => !v)}
              aria-label="Select language"
            >
              <span>{lang.toUpperCase()}</span>
              <ChevronDown size={14} className={langMenuOpen ? "rotated" : ""} />
            </button>
            {langMenuOpen && (
              <div className="lang-menu">
                <button
                  type="button"
                  className={lang === "fr" ? "active" : ""}
                  onClick={() => { onLang("fr"); setLangMenuOpen(false); }}
                >
                  Français (FR)
                </button>
                <button
                  type="button"
                  className={lang === "en" ? "active" : ""}
                  onClick={() => { onLang("en"); setLangMenuOpen(false); }}
                >
                  English (EN)
                </button>
              </div>
            )}
          </div>

          <a href="/cv" onClick={(e) => handleNav(e, "/cv")} className="btn-nav-cv">
            <Download size={13} />
            <span>CV</span>
          </a>

          <button className="icon-btn mobile-nav-btn" onClick={() => setOpen((v) => !v)} aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="mobile-nav-panel"
          >
            <div style={{ display: "grid", gap: 4, padding: "14px 24px 20px" }}>
              {links.map((l) => (
                <a
                  key={l.path}
                  href={l.path}
                  onClick={(e) => handleNav(e, l.path)}
                  className={`mobile-link ${route === l.path ? "active" : ""}`}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
