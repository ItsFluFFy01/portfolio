import { useMemo, useState, type CSSProperties, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Calendar,
  Code2,
  Database,
  ExternalLink,
  Image as ImageIcon,
  Rocket,
  Sparkles,
  Star,
  X,
} from "lucide-react";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1.27a11 11 0 0 0-3.48 21.46c.55.1.73-.24.73-.53v-1.85c-3.03.66-3.67-1.45-3.67-1.45-.5-1.26-1.21-1.6-1.21-1.6-.99-.68.07-.66.07-.66 1.09.08 1.67 1.12 1.67 1.12.97 1.66 2.54 1.18 3.16.9.1-.7.38-1.18.69-1.45-2.42-.27-4.96-1.21-4.96-5.38 0-1.19.42-2.16 1.12-2.92-.11-.28-.49-1.39.11-2.89 0 0 .92-.29 3 1.12a10.4 10.4 0 0 1 5.46 0c2.08-1.41 3-1.12 3-1.12.6 1.5.22 2.61.11 2.89.7.76 1.12 1.73 1.12 2.92 0 4.18-2.54 5.1-4.97 5.37.39.34.74 1.01.74 2.04v3.02c0 .29.18.63.74.53A11 11 0 0 0 12 1.27Z" />
    </svg>
  );
}
import { useFetch } from "../api";
import { profile, projectsData, uiCopy } from "../data/portfolioData";
import type { ApiProject, CvProfile, DomainKey, Lang, ProjectFilter, ProjectItem } from "../types";
import { getProjectTheme } from "../utils/projectThemes";
import ContextualCvBar from "./ContextualCvBar";
import TechChip from "./TechChip";

interface ProjectsProps {
  lang: Lang;
  activeTrack: DomainKey;
  onPreviewCv: (cv: CvProfile, cvLang: Lang) => void;
  compact?: boolean;
  onViewAll?: () => void;
}

const normalizeTag = (tag: string): DomainKey => {
  if (tag === "ia" || tag === "ai") return "ai";
  if (tag === "data") return "data";
  return "dev";
};

const domainIcon = (domain: DomainKey) => {
  if (domain === "data") return Database;
  if (domain === "ai") return BrainCircuit;
  return Code2;
};

function handleCardSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  e.currentTarget.style.setProperty("--mx", `${x.toFixed(1)}%`);
  e.currentTarget.style.setProperty("--my", `${y.toFixed(1)}%`);
}

const HOME_FLAGSHIP_IDS = [1, 8, 5]; // SentimentIQ, SakinaMind, CassLab

export default function Projects({ lang, activeTrack, onPreviewCv, compact = false, onViewAll }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { data: apiProjects } = useFetch<ApiProject>("/api/projects");

  const mergedProjects: ProjectItem[] = useMemo(() => {
    if (!apiProjects || apiProjects.length === 0) return projectsData;
    const byId = new Map(projectsData.map((p) => [p.id, p]));
    const extras: ProjectItem[] = apiProjects
      .filter((a) => !byId.has(a.id))
      .map((a) => ({
        id: a.id,
        title: { fr: a.title, en: a.title },
        date: { fr: a.date, en: a.date },
        tags: a.tags.map(normalizeTag),
        description: { fr: a.description, en: a.description },
        tech: a.tech,
      }));
    return [...projectsData, ...extras];
  }, [apiProjects]);

  const shown = useMemo(() => {
    if (compact) {
      const map = new Map(mergedProjects.map((p) => [p.id, p]));
      return HOME_FLAGSHIP_IDS.map((id) => map.get(id)).filter(Boolean) as ProjectItem[];
    }
    if (filter === "all") return mergedProjects;
    return mergedProjects.filter((p) => p.tags.includes(filter));
  }, [compact, filter, mergedProjects]);

  const flagshipProjects = useMemo(() => {
    if (compact) return shown;
    return shown.filter((p) => p.featured);
  }, [compact, shown]);

  const standardProjects = useMemo(() => {
    if (compact) return [];
    return shown.filter((p) => !p.featured);
  }, [compact, shown]);
  const contextualDomain: DomainKey = filter === "all" ? activeTrack : filter;

  const selectedIndex = selectedProject ? shown.findIndex((p) => p.id === selectedProject.id) : -1;

  const navigateModal = (dir: -1 | 1) => {
    if (selectedIndex < 0 || shown.length === 0) return;
    const nextIdx = (selectedIndex + dir + shown.length) % shown.length;
    setSelectedProject(shown[nextIdx]);
  };

  const renderShowcaseFrame = (p: ProjectItem, indexNum: string, isHeroCard = false) => {
    const imgPath = p.image ?? `/pics/project-${p.id}.jpg`;
    const isBroken = brokenImages[p.id];
    const PrimaryIcon = domainIcon(p.tags[0] ?? "dev");
    const theme = getProjectTheme(p.id, lang);

    return (
      <div className="proj-media-stage">
        {!isHeroCard && (
          <div className="proj-card-top-bar">
            <span className="proj-mac-dots" aria-hidden="true">
              <span className="dot-r" />
              <span className="dot-y" />
              <span className="dot-g" />
            </span>
            <span className="proj-card-top-meta">
              <strong className="mono">{indexNum}.</strong> {p.date[lang]}
            </span>
          </div>
        )}

        <div
          className={`showcase-frame${isHeroCard ? " is-hero-frame" : ""}`}
          role="button"
          tabIndex={0}
          aria-label={lang === "fr" ? `Explorer ${p.title.fr}` : `Explore ${p.title.en}`}
          onClick={() => setSelectedProject(p)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setSelectedProject(p);
            }
          }}
        >
          {isHeroCard && (
            <div className="proj-hero-frame-dots">
              <span className="proj-mac-dots" aria-hidden="true">
                <span className="dot-r" />
                <span className="dot-y" />
                <span className="dot-g" />
              </span>
            </div>
          )}

          {!isHeroCard && (
            <span className="proj-frame-arrow-btn" aria-hidden="true">
              <ArrowRight size={14} />
            </span>
          )}

          <div className="showcase-img-wrap">
          {!isBroken ? (
            <img
              src={imgPath}
              alt={p.title[lang]}
              loading="lazy"
              onError={() => setBrokenImages((prev) => ({ ...prev, [p.id]: true }))}
            />
          ) : (
            <div className="project-media-placeholder">
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  display: "grid",
                  placeItems: "center",
                  background: "var(--surface)",
                  border: `1px solid ${theme.accent}`,
                  color: theme.accent,
                }}
              >
                <PrimaryIcon size={21} />
              </div>
              <div
                className="mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "11px",
                  color: "var(--ink-3)",
                }}
              >
                <ImageIcon size={12} />
                <span>public{imgPath}</span>
              </div>
            </div>
          )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className={`section projects-showcase-section${!compact ? " section-page" : ""}`}>
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className="kicker proj-kicker-pill">
            <Rocket size={13} />
            <span>{uiCopy.projects.eyebrow[lang]}</span>
          </div>
          <h2 className="h2" style={{ marginBottom: "12px" }}>
            {lang === "fr" ? (
              <>
                Projets{" "}
                <span style={{ background: "linear-gradient(90deg, #9333ea 0%, #6366f1 48%, #38bdf8 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                  sélectionnés
                </span>
              </>
            ) : (
              <>
                Selected{" "}
                <span style={{ background: "linear-gradient(90deg, #9333ea 0%, #6366f1 48%, #38bdf8 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                  Projects
                </span>
              </>
            )}
          </h2>
          <p className="lead" style={{ marginBottom: compact ? "32px" : "56px" }}>
            {compact
              ? (lang === "fr"
                  ? "Sélection de mes 3 réalisations phares en Data Streaming, Intelligence Artificielle et Systèmes Distribués."
                  : "Curated selection of 3 flagship architectures across Data Streaming, AI, and Distributed Systems.")
              : uiCopy.projects.subtitle[lang]}
          </p>

          {!compact && (
            <>
              <div className="filter-bar" role="group" aria-label={lang === "fr" ? "Filtrer les projets" : "Filter projects"}>
                {uiCopy.projects.filters.map((f) => {
                  const active = filter === f.key;
                  return (
                    <button
                      key={f.key}
                      type="button"
                      className="filter-btn"
                      aria-pressed={active}
                      onClick={() => setFilter(f.key)}
                    >
                      {active && (
                        <motion.span
                          layoutId="projFilter"
                          className="filter-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      {f.label[lang]}
                    </button>
                  );
                })}
              </div>

              <ContextualCvBar lang={lang} defaultDomain={contextualDomain} onPreviewCv={onPreviewCv} />
            </>
          )}
        </motion.div>

        {/* Flagship Editorial Bento Section */}
        {flagshipProjects.length > 0 && (
          <div className="bento-flagship-list">
            <AnimatePresence mode="popLayout">
              {flagshipProjects.map((p, idx) => {
                const theme = getProjectTheme(p.id, lang);
                const PrimaryIcon = domainIcon(p.tags[0] ?? "dev");
                const indexNum = String(idx + 1).padStart(2, "0");
                const count = flagshipProjects.length;
                const isHero = (count === 1 || count === 3 || count === 4) && idx === 0;
                const isHalf = count === 2 || (count === 3 && idx > 0);
                const cardStyle = {
                  "--proj-a": theme.accent,
                  "--proj-b": theme.accent2,
                  "--proj-tint": theme.tint,
                } as CSSProperties;

                return (
                  <motion.article
                    layout
                    key={p.id}
                    className={`bento-flagship proj-glow-card${isHero ? " is-hero" : isHalf ? " span-6" : ""}`}
                    style={cardStyle}
                    onMouseMove={handleCardSpotlight}
                    initial={{ opacity: 0, y: 24, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ y: -7 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ type: "spring", stiffness: 240, damping: 22, delay: idx * 0.07 }}
                  >
                    <span className="proj-corner-flare flare-tl" aria-hidden="true" />
                    <span className="proj-corner-flare flare-br" aria-hidden="true" />
                    {renderShowcaseFrame(p, indexNum, isHero)}

                    <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: "12px", flex: 1 }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                            {p.tags.map((tag) => (
                              <span key={tag} className={`tag tag-${tag}`}>
                                {tag === "data" ? "Data" : tag === "ai" ? (lang === "fr" ? "IA" : "AI") : "Dev"}
                              </span>
                            ))}
                            <span className="project-subject-pill">
                              <PrimaryIcon size={12} />
                              <span>{theme.badgeLabel}</span>
                            </span>
                          </div>

                          {isHero && (
                            <span className="proj-date-pill mono">
                              <Calendar size={12} />
                              <span>{p.date[lang]}</span>
                            </span>
                          )}
                        </div>

                        <h3
                          className="h3"
                          style={{ fontSize: isHero ? "clamp(24px, 2.6vw, 31px)" : "19.5px", margin: 0, lineHeight: 1.22, cursor: "pointer" }}
                          onClick={() => setSelectedProject(p)}
                        >
                          {p.title[lang]}
                        </h3>

                        <p className={isHero ? "" : "project-desc-clamp"} style={{ fontSize: isHero ? "15px" : "13.5px", color: "var(--ink-2)", margin: 0, lineHeight: 1.62 }}>
                          {p.description[lang]}
                        </p>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "auto" }}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                          {(isHero ? p.tech : p.tech.slice(0, 4)).map((t, tIdx) => (
                            <TechChip key={t} label={t} index={tIdx} />
                          ))}
                          {!isHero && p.tech.length > 4 && (
                            <span className="mono skill-more-chip">+{p.tech.length - 4}</span>
                          )}
                        </div>

                        <div className="proj-card-actions">
                          <button
                            type="button"
                            className="proj-btn-gradient"
                            onClick={() => setSelectedProject(p)}
                          >
                            <span>{isHero ? (lang === "fr" ? "Explorer le projet" : "Explore project") : (lang === "fr" ? "Voir le projet" : "View project")}</span>
                            <ArrowRight size={14} />
                          </button>

                          {p.github && (
                            <a
                              href={p.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="proj-btn-glass"
                            >
                              <GithubIcon size={14} />
                              <span>{lang === "fr" ? "Voir sur GitHub" : "View on GitHub"}</span>
                            </a>
                          )}

                          {p.link && (
                            <a
                              href={p.link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="proj-btn-glass"
                            >
                              <span>{lang === "fr" ? "Article" : "Article"}</span>
                              <ExternalLink size={13} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {/* Standard Personalized Grid */}
        {standardProjects.length > 0 && (
          <motion.div layout className="grid-auto">
            <AnimatePresence mode="popLayout">
              {standardProjects.map((p, idx) => {
                const theme = getProjectTheme(p.id, lang);
                const PrimaryIcon = domainIcon(p.tags[0] ?? "dev");
                const indexNum = String(flagshipProjects.length + idx + 1).padStart(2, "0");

                const cardStyle = {
                  "--proj-a": theme.accent,
                  "--proj-b": theme.accent2,
                  "--proj-tint": theme.tint,
                } as CSSProperties;

                return (
                  <motion.article
                    layout
                    key={p.id}
                    className="card project-card proj-glow-card"
                    style={cardStyle}
                    onMouseMove={handleCardSpotlight}
                    initial={{ opacity: 0, scale: 0.95, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 240, damping: 22, delay: Math.min(idx * 0.04, 0.2) }}
                  >
                    <span className="proj-corner-flare flare-tl" aria-hidden="true" />
                    <span className="proj-corner-flare flare-br" aria-hidden="true" />
                    {renderShowcaseFrame(p, indexNum, false)}

                    <div style={{ flex: 1, position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                        <span className="project-subject-pill">
                          <PrimaryIcon size={11} />
                          <span>{theme.badgeLabel}</span>
                        </span>
                        <div style={{ display: "flex", gap: "5px" }}>
                          {p.tags.map((tag) => (
                            <span key={tag} className={`tag tag-${tag}`}>
                              {tag === "data" ? "Data" : tag === "ai" ? (lang === "fr" ? "IA" : "AI") : "Dev"}
                            </span>
                          ))}
                        </div>
                      </div>

                      <h3
                        className="h3"
                        style={{ fontSize: "19.5px", margin: 0, lineHeight: 1.25, cursor: "pointer" }}
                        onClick={() => setSelectedProject(p)}
                      >
                        {p.title[lang]}
                      </h3>

                      <p className="project-desc-clamp">{p.description[lang]}</p>
                    </div>

                    <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: "12px", paddingTop: "8px" }}>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        {p.tech.slice(0, 4).map((t, tIdx) => (
                          <TechChip key={t} label={t} index={tIdx} />
                        ))}
                        {p.tech.length > 4 && (
                          <span className="mono skill-more-chip">+{p.tech.length - 4}</span>
                        )}
                      </div>

                      <div className="proj-card-actions">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(p)}
                          className="proj-btn-gradient"
                        >
                          <span>{lang === "fr" ? "Voir le projet" : "View project"}</span>
                          <ArrowRight size={14} />
                        </button>
                        {p.github && (
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="proj-btn-glass"
                          >
                            <GithubIcon size={14} />
                            <span>{lang === "fr" ? "Voir sur GitHub" : "View on GitHub"}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        <div className="proj-bottom-footer">
          <div className="proj-passion-pill">
            <Star size={14} className="proj-passion-star" />
            <span>
              {lang === "fr"
                ? "Une passion pour l'innovation et les technologies de demain"
                : "Driven by innovation and tomorrow's technologies"}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-btn-glass"
              style={{ padding: "12px 22px", fontSize: "14px" }}
            >
              <GithubIcon size={16} />
              <span>{lang === "fr" ? "Voir mon profil GitHub" : "View GitHub Profile"}</span>
            </a>

            {compact && onViewAll && (
              <button type="button" onClick={onViewAll} className="proj-btn-gradient" style={{ padding: "12px 26px", fontSize: "14px" }}>
                <span>{lang === "fr" ? `Voir tous les ${mergedProjects.length} projets` : `Explore all ${mergedProjects.length} projects`}</span>
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Project Case-Study Modal */}
      <AnimatePresence>
        {selectedProject && (() => {
          const theme = getProjectTheme(selectedProject.id, lang);
          const PrimaryIcon = domainIcon(selectedProject.tags[0] ?? "dev");
          const imgPath = selectedProject.image ?? `/pics/project-${selectedProject.id}.jpg`;
          const isBroken = brokenImages[selectedProject.id];
          const isPublicationProject = selectedProject.id === 5;

          return (
            <motion.div
              className="modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="modal-panel"
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 16 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                style={{
                  borderTop: `5px solid ${theme.accent}`,
                  padding: "28px 32px",
                  position: "relative",
                  maxHeight: "90vh",
                  overflowY: "auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
                }}
              >
                {/* Header row */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "8px" }}>
                      <span
                        className="mono"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          padding: "4px 11px",
                          borderRadius: "999px",
                          fontSize: "11.5px",
                          fontWeight: 700,
                          color: "#fff",
                          background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})`,
                        }}
                      >
                        <PrimaryIcon size={12} />
                        <span>{theme.badgeLabel}</span>
                      </span>

                      {isPublicationProject && (
                        <span
                          className="mono"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "5px",
                            padding: "4px 11px",
                            borderRadius: "999px",
                            fontSize: "11px",
                            fontWeight: 700,
                            color: "#38bdf8",
                            background: "rgba(56, 189, 248, 0.12)",
                            border: "1px solid rgba(56, 189, 248, 0.3)",
                          }}
                        >
                          SoftwareX · Elsevier
                        </span>
                      )}

                      <span className="mono" style={{ fontSize: "12.5px", color: "var(--ink-3)" }}>
                        {selectedProject.date[lang]}
                      </span>
                    </div>

                    <h3 className="h2" style={{ fontSize: "clamp(22px, 3vw, 29px)", margin: 0, lineHeight: 1.25 }}>
                      {selectedProject.title[lang]}
                    </h3>
                  </div>

                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => setSelectedProject(null)}
                    aria-label={lang === "fr" ? "Fermer" : "Close"}
                    style={{ flexShrink: 0 }}
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Project Image - Exact 16:9 ratio, zero cropping, full sharpness */}
                {!isBroken && (
                  <div
                    style={{
                      width: "100%",
                      aspectRatio: "16 / 9",
                      borderRadius: "16px",
                      overflow: "hidden",
                      border: "1px solid var(--border)",
                      background: "var(--bg-alt)",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.25)",
                    }}
                  >
                    <img
                      src={imgPath}
                      alt={selectedProject.title[lang]}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        display: "block",
                      }}
                    />
                  </div>
                )}

                {/* Highlight Badge */}
                {selectedProject.highlight && (
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "7px",
                      padding: "7px 14px",
                      borderRadius: "10px",
                      fontFamily: "var(--font-mono)",
                      fontSize: "12.5px",
                      fontWeight: 600,
                      color: theme.accent,
                      background: theme.tint,
                      alignSelf: "flex-start",
                    }}
                  >
                    <Sparkles size={14} />
                    <span>{selectedProject.highlight[lang]}</span>
                  </div>
                )}

                {/* Publication specific card details for CassLab */}
                {isPublicationProject && (
                  <div
                    style={{
                      background: "rgba(99, 102, 241, 0.08)",
                      border: "1px solid rgba(129, 140, 248, 0.25)",
                      borderRadius: "14px",
                      padding: "16px 20px",
                      display: "grid",
                      gap: "10px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                      <strong style={{ fontSize: "14px", color: "var(--accent)" }}>
                        {lang === "fr" ? "Article Scientifique en Open Access" : "Open Access Peer-Reviewed Paper"}
                      </strong>
                      <span className="mono" style={{ fontSize: "12px", color: "var(--ink-3)" }}>
                        ISSN: 2352-7110
                      </span>
                    </div>
                    <div style={{ fontSize: "13.5px", color: "var(--ink-2)", fontStyle: "italic" }}>
                      {lang === "fr"
                        ? "Auteurs : Lamyae Misbah, Nouha El Bahloul, Nour Er-raji (sous la direction du Pr Mohamed Hanine) — ENSA El Jadida."
                        : "Authors: Lamyae Misbah, Nouha El Bahloul, Nour Er-raji (supervised by Prof. Mohamed Hanine) — ENSA El Jadida."}
                    </div>
                  </div>
                )}

                {/* Description */}
                <p style={{ fontSize: "15px", lineHeight: 1.7, color: "var(--ink-2)", margin: 0 }}>
                  {selectedProject.description[lang]}
                </p>

                {/* Technologies */}
                <div>
                  <div style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--ink-3)", fontWeight: 700, marginBottom: "8px" }}>
                    {lang === "fr" ? "Technologies & Outils utilisés :" : "Technologies & Frameworks:"}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {selectedProject.tech.map((t, idx) => (
                      <TechChip key={t} label={t} index={idx} />
                    ))}
                  </div>
                </div>

                {/* Bottom Actions Bar */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "14px",
                    paddingTop: "16px",
                    borderTop: "1px solid var(--border)",
                    marginTop: "8px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <button type="button" className="btn-sm" onClick={() => navigateModal(-1)}>
                      <ArrowLeft size={13} />
                      <span>{lang === "fr" ? "Précédent" : "Previous"}</span>
                    </button>
                    <span className="mono" style={{ fontSize: "12px", color: "var(--ink-3)" }}>
                      {selectedIndex + 1} / {shown.length}
                    </span>
                    <button type="button" className="btn-sm" onClick={() => navigateModal(1)}>
                      <span>{lang === "fr" ? "Suivant" : "Next"}</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="proj-btn-glass"
                        style={{ padding: "11px 20px", fontSize: "14px" }}
                      >
                        <GithubIcon size={15} />
                        <span>{lang === "fr" ? "Voir sur GitHub" : "View on GitHub"}</span>
                      </a>
                    )}

                    {selectedProject.link && (
                      <a
                        href={selectedProject.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                        style={{
                          padding: "11px 22px",
                          fontSize: "14px",
                          fontWeight: 700,
                          background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})`,
                          boxShadow: `0 8px 24px ${theme.tint}`,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <span>{selectedProject.link.label[lang]}</span>
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </section>
  );
}
