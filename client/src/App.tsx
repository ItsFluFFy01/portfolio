import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import ParticleCanvas from "./components/ParticleCanvas";
import Hero from "./components/Hero";
import Publication from "./components/Publication";
import Projects from "./components/Projects";
import { CertificationsSection, ExperienceSection, SkillsSection } from "./components/Sections";
import CvHub from "./components/CvHub";
import Contact from "./components/Contact";
import { profile } from "./data/portfolioData";
import type { CvProfile, DomainKey, Lang, RoutePath, Theme } from "./types";

const VALID_ROUTES: RoutePath[] = ["/", "/projects", "/experience", "/skills", "/cv", "/contact"];

function parseRoute(pathname: string): RoutePath {
  return VALID_ROUTES.includes(pathname as RoutePath) ? (pathname as RoutePath) : "/";
}

export default function App() {
  const [lang, setLang] = useState<Lang>("fr");
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("theme") as Theme | null;
    return saved ?? "dark";
  });
  const [route, setRoute] = useState<RoutePath>(() => parseRoute(window.location.pathname));
  const [activeTrack, setActiveTrack] = useState<DomainKey>("ai");
  const [previewState, setPreviewState] = useState<{ cv: CvProfile; cvLang: Lang } | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  useEffect(() => {
    const onPop = () => setRoute(parseRoute(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function navigate(next: RoutePath) {
    if (next !== route) {
      window.history.pushState({}, "", next);
      setRoute(next);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleTheme() {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }

  const openPreview = (cv: CvProfile, cvLang: Lang) => setPreviewState({ cv, cvLang });

  return (
    <>
      <motion.div className="scroll-ribbon" style={{ scaleX }} />
      <ParticleCanvas />
      <div className="ambient" aria-hidden="true">
        <div className="ambient-blob" />
        <div className="ambient-blob" />
        <div className="ambient-blob" />
      </div>

      <div className="page">
        <Navbar
          lang={lang}
          onLang={setLang}
          theme={theme}
          onTheme={toggleTheme}
          route={route}
          onNavigate={navigate}
        />

        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {route === "/" && (
                <>
                  <Hero
                    lang={lang}
                    track={activeTrack}
                    onTrack={setActiveTrack}
                    onPreview={openPreview}
                    onNavigate={navigate}
                  />
                  <Publication lang={lang} />
                  <Projects
                    lang={lang}
                    activeTrack={activeTrack}
                    onPreviewCv={openPreview}
                    compact
                    onViewAll={() => navigate("/projects")}
                  />
                  <ExperienceSection
                    lang={lang}
                    onPreviewCv={openPreview}
                    compact
                    onViewAll={() => navigate("/experience")}
                  />
                  <SkillsSection
                    lang={lang}
                    onPreviewCv={openPreview}
                    compact
                    onViewAll={() => navigate("/skills")}
                  />
                  <CvHub
                    lang={lang}
                    previewState={previewState}
                    onPreviewChange={setPreviewState}
                  />
                  <Contact lang={lang} />
                </>
              )}

              {route === "/projects" && (
                <>
                  <Projects
                    lang={lang}
                    activeTrack={activeTrack}
                    onPreviewCv={openPreview}
                  />
                  <CvHub lang={lang} previewState={previewState} onPreviewChange={setPreviewState} modalOnly />
                </>
              )}

              {route === "/experience" && (
                <>
                  <ExperienceSection lang={lang} onPreviewCv={openPreview} />
                  <Publication lang={lang} />
                  <CvHub lang={lang} previewState={previewState} onPreviewChange={setPreviewState} modalOnly />
                </>
              )}

              {route === "/skills" && (
                <>
                  <SkillsSection lang={lang} onPreviewCv={openPreview} />
                  <CertificationsSection lang={lang} />
                  <CvHub lang={lang} previewState={previewState} onPreviewChange={setPreviewState} modalOnly />
                </>
              )}

              {route === "/cv" && (
                <CvHub
                  lang={lang}
                  previewState={previewState}
                  onPreviewChange={setPreviewState}
                />
              )}

              {route === "/contact" && <Contact lang={lang} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="footer">
          <div>
            &copy; 2026 {profile.name} &middot; {profile.location[lang]}
          </div>
          <div style={{ display: "flex", gap: "18px" }}>
            <a href={profile.github} target="_blank" rel="noreferrer" style={{ color: "var(--ink-2)", textDecoration: "none" }}>
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" style={{ color: "var(--ink-2)", textDecoration: "none" }}>
              LinkedIn
            </a>
            <a href={profile.credly} target="_blank" rel="noreferrer" style={{ color: "var(--ink-2)", textDecoration: "none" }}>
              Credly
            </a>
            <a
              href="/cv"
              onClick={(e) => {
                e.preventDefault();
                navigate("/cv");
              }}
              style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 600 }}
            >
              {lang === "fr" ? "Télécharger CV" : "Download CV"}
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
