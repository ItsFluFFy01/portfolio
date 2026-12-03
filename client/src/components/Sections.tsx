import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Brain,
  BrainCircuit,
  Briefcase,
  Calendar,
  Code2,
  Database,
  ExternalLink,
  Globe,
  GraduationCap,
  Laptop,
  Layers,
  MapPin,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
} from "lucide-react";
import { useFetch } from "../api";
import {
  associativeData,
  certificationsData,
  educationData,
  experienceData,
  profile,
  skillGroupsData,
  uiCopy,
} from "../data/portfolioData";
import type { ApiExperience, CvProfile, DomainKey, Lang, ProjectFilter } from "../types";
import ContextualCvBar from "./ContextualCvBar";
import TechChip from "./TechChip";

const COMPACT_SKILL_IDS = ["ai-ml", "big-data", "web-mobile"];

const SKILL_ICON_MAP: Record<string, typeof BrainCircuit> = {
  "ai-ml": BrainCircuit,
  "big-data": Database,
  bi: Layers,
  "web-mobile": Code2,
  databases: Database,
  "languages-devops": Terminal,
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface SectionsProps {
  lang: Lang;
  onPreviewCv: (cv: CvProfile, cvLang: Lang) => void;
  compact?: boolean;
  onViewAll?: () => void;
}

export function ExperienceSection({ lang, compact = false, onViewAll }: SectionsProps) {
  const { data: apiExp } = useFetch<ApiExperience>("/api/experience");

  const experiences = useMemo(() => {
    if (!apiExp.length) return experienceData;
    const byId = new Map(experienceData.map((e) => [e.id, e]));
    return apiExp.map((ae) => {
      const local = byId.get(ae.id);
      if (local) return local;
      return {
        id: ae.id,
        title: { fr: ae.title, en: ae.title },
        company: ae.company,
        location: { fr: "Maroc", en: "Morocco" },
        date: { fr: ae.date, en: ae.date },
        domain: "dev" as DomainKey,
        highlights: { fr: [ae.description], en: [ae.description] },
        tech: ae.tech,
      };
    });
  }, [apiExp]);

  return (
    <section id="experience" className={`section${!compact ? " section-page" : ""}`}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <div className="kicker">
            <Briefcase size={14} />
            <span>{uiCopy.experience.eyebrow[lang]}</span>
          </div>
          <h2 className="h2" style={{ marginBottom: "12px" }}>
            {lang === "fr" ? (
              <>
                Parcours professionnel &{" "}
                <span style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                  académique
                </span>
              </>
            ) : (
              <>
                Professional &{" "}
                <span style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                  Academic Journey
                </span>
              </>
            )}
          </h2>
          <p className="lead" style={{ marginBottom: compact ? "28px" : "44px" }}>
            {compact
              ? (lang === "fr"
                  ? "Synthèse de mes expériences en ingénierie logicielle & IA et de mon cursus d'État à l'ENSAJ."
                  : "Overview of key software & AI engineering internships and degree milestones at ENSAJ.")
              : (lang === "fr"
                  ? "Détail de mon parcours d'ingénieure, stages en entreprise et engagements associatifs."
                  : "Detailed history of engineering internships, academic milestones, and leadership.")}
          </p>
        </motion.div>

        {compact ? (
          <div className="exp-layout-grid">
            {/* LEFT COLUMN: Industry Experiences */}
            <div className="exp-column">
              <div className="exp-col-header">
                <div className="exp-col-title-wrap">
                  <span className="exp-col-icon exp-col-icon-ai">
                    <Briefcase size={16} />
                  </span>
                  <h3 className="h3" style={{ fontSize: "18px", margin: 0 }}>
                    {uiCopy.experience.expTitle[lang]}
                  </h3>
                </div>
                <span className="exp-count-pill">
                  {experiences.length} {lang === "fr" ? "stages" : "internships"}
                </span>
              </div>

              <div className="timeline">
                {experiences.map((e, idx) => (
                  <motion.article
                    key={e.id}
                    className={`card timeline-card timeline-card-${e.domain}`}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ x: 4 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.42, delay: idx * 0.08, ease: EASE_OUT }}
                  >
                    <span className={`timeline-dot timeline-dot-${e.domain}`} />
                    <div className="timeline-card-top">
                      <div className="exp-company-head">
                        {e.logo && (
                          <div className={`exp-showcase-logo-box exp-showcase-logo-box-sm exp-showcase-logo-${e.domain}`}>
                            <img
                              src={e.logo}
                              alt={`Logo ${e.company}`}
                              className={`exp-showcase-logo-img exp-showcase-logo-img-${e.domain}`}
                              loading="lazy"
                            />
                          </div>
                        )}
                        <div>
                          <div className="exp-compact-company">{e.company}</div>
                          {e.companySubtitle && (
                            <span className={`tag tag-${e.domain}`} style={{ fontSize: "11px", padding: "2px 8px" }}>
                              {e.companySubtitle[lang]}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="mono timeline-meta">
                        {e.date[lang]} · {e.location[lang]}
                      </span>
                    </div>
                    <h4 className="h3" style={{ fontSize: "17.5px", margin: "6px 0 8px" }}>{e.title[lang]}</h4>

                    <p className="exp-summary-line">
                      {e.highlights[lang][0]}
                    </p>

                    <div className="timeline-card-footer">
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        {e.tech.slice(0, 4).map((t, tIdx) => (
                          <TechChip key={t} label={t} index={tIdx} />
                        ))}
                        {e.tech.length > 4 && (
                          <span className="mono" style={{ fontSize: "11px", color: "var(--ink-3)", alignSelf: "center", paddingLeft: "4px" }}>
                            +{e.tech.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: Academic Path & Key Highlights */}
            <div className="exp-column">
              <div className="exp-col-header">
                <div className="exp-col-title-wrap">
                  <span className="exp-col-icon exp-col-icon-data">
                    <GraduationCap size={17} />
                  </span>
                  <h3 className="h3" style={{ fontSize: "18px", margin: 0 }}>
                    {lang === "fr" ? "Formation & Atouts" : "Education & Highlights"}
                  </h3>
                </div>
                <span className="exp-count-pill">2022 – 2027</span>
              </div>

              <div style={{ display: "grid", gap: "14px" }}>
                {educationData.slice(0, 1).map((ed, idx) => (
                  <motion.article
                    key={ed.period}
                    className="card edu-card"
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ y: -3 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.42, delay: idx * 0.08, ease: EASE_OUT }}
                  >
                    <div className="edu-card-top">
                      <strong className="edu-school">{ed.school}</strong>
                      <span className="tag tag-data">{ed.period}</span>
                    </div>
                    <div className="edu-degree">{ed.degree[lang]}</div>
                    <p className="edu-details">{ed.details[lang]}</p>
                  </motion.article>
                ))}

                <motion.div
                  className="card edu-highlights-card"
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ y: -3 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.42, delay: 0.14, ease: EASE_OUT }}
                >
                  <div className="edu-highlight-row">
                    <span className="edu-highlight-icon">
                      <Users size={15} />
                    </span>
                    <div>
                      <div className="edu-highlight-label">
                        {lang === "fr" ? "Leadership & Associatif" : "Leadership & Clubs"}
                      </div>
                      <div className="edu-highlight-val">
                        {lang === "fr"
                          ? "Responsable de classe 2ITE · Ex-Responsable média PlayForever · AppInScience"
                          : "2ITE Class Representative · Former Media Lead PlayForever · AppInScience"}
                      </div>
                    </div>
                  </div>

                  <div className="edu-highlight-row">
                    <span className="edu-highlight-icon">
                      <Globe size={15} />
                    </span>
                    <div>
                      <div className="edu-highlight-label">
                        {lang === "fr" ? "Langues" : "Languages"}
                      </div>
                      <div className="edu-highlight-val">
                        {lang === "fr"
                          ? "Arabe (natif) · Français (courant) · Anglais (courant)"
                          : "Arabic (native) · French (fluent) · English (fluent)"}
                      </div>
                    </div>
                  </div>

                  <div className="edu-highlight-row">
                    <span className="edu-highlight-icon">
                      <Sparkles size={15} />
                    </span>
                    <div>
                      <div className="edu-highlight-label">
                        {lang === "fr" ? "Objectif 2027" : "2027 Goal"}
                      </div>
                      <div className="edu-highlight-val">
                        {lang === "fr"
                          ? "Stage PFE en Data Engineering, IA/LLM ou Développement Full-Stack"
                          : "PFE Internship in Data Engineering, AI/LLM, or Full-Stack Dev"}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        ) : (
          <div className="exp-page-stack">
            {/* BLOCK 1: Separated Industry Experiences */}
            <div className="exp-page-block">
              <div className="exp-showcase-headbar">
                <div className="exp-showcase-title-group">
                  <span className="exp-showcase-main-icon">
                    <Briefcase size={20} />
                  </span>
                  <span className="exp-showcase-vbar" aria-hidden="true" />
                  <div>
                    <h3 className="exp-showcase-h3">
                      {lang === "fr" ? (
                        <>
                          Expériences en <span className="exp-showcase-accent">entreprise</span>
                        </>
                      ) : (
                        <>
                          Industry <span className="exp-showcase-accent">Experience</span>
                        </>
                      )}
                    </h3>
                    <p className="exp-showcase-sub">
                      {lang === "fr"
                        ? "Deux stages enrichissants au cœur de l'innovation"
                        : "Two impactful internships at the heart of innovation"}
                    </p>
                  </div>
                </div>
                <span className="exp-showcase-count">
                  <Briefcase size={14} />
                  <span>
                    {experiences.length} {lang === "fr" ? "stages" : "internships"}
                  </span>
                </span>
              </div>

              <div className="exp-page-grid-2">
                {experiences.map((e, idx) => {
                  const bulletIcons = e.domain === "ai" ? [Brain, Rocket] : [Laptop, Database];
                  return (
                    <motion.article
                      key={e.id}
                      className={`exp-showcase-card exp-showcase-card-${e.domain}`}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -4 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.4, delay: idx * 0.08, ease: EASE_OUT }}
                    >
                      <span className="exp-showcase-glow" aria-hidden="true" />

                      <div className="exp-showcase-company-row">
                        {e.logo && (
                          <div className={`exp-showcase-logo-box exp-showcase-logo-${e.domain}`}>
                            <img
                              src={e.logo}
                              alt={`Logo ${e.company}`}
                              className={`exp-showcase-logo-img exp-showcase-logo-img-${e.domain}`}
                              loading="lazy"
                            />
                          </div>
                        )}
                        <div className="exp-showcase-company-info">
                          <div className="exp-showcase-company-name">{e.company}</div>
                          {e.companySubtitle && (
                            <span className={`exp-showcase-company-pill exp-showcase-pill-${e.domain}`}>
                              {e.companySubtitle[lang]}
                            </span>
                          )}
                          <div className="exp-showcase-meta-row">
                            <span>
                              <Calendar size={13} />
                              {e.date[lang]}
                            </span>
                            <span className="exp-meta-sep" aria-hidden="true">|</span>
                            <span>
                              <MapPin size={13} />
                              {e.location[lang]}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="exp-showcase-role-row">
                        <span className={`exp-role-bar exp-role-bar-${e.domain}`} aria-hidden="true" />
                        <h4 className="exp-showcase-role">{e.title[lang]}</h4>
                      </div>

                      <div className="exp-showcase-bullets">
                        {e.highlights[lang].slice(0, 2).map((item, bIdx) => {
                          const BulletIcon = bulletIcons[bIdx % bulletIcons.length];
                          return (
                            <div key={item} className="exp-showcase-bullet">
                              <span className={`exp-bullet-icon-box exp-bullet-icon-${e.domain}`}>
                                <BulletIcon size={16} />
                              </span>
                              <p>{item}</p>
                            </div>
                          );
                        })}
                      </div>

                      <div className="exp-showcase-footer">
                        <div className="exp-showcase-tech-list">
                          {e.tech.map((t) => (
                            <span key={t} className={`exp-showcase-tech exp-showcase-tech-${e.domain}`}>
                              {t}
                            </span>
                          ))}
                        </div>
                        <a
                          href="/projects"
                          className={`exp-showcase-arrow exp-showcase-arrow-${e.domain}`}
                          aria-label={lang === "fr" ? "Voir les projets associés" : "View related projects"}
                        >
                          <ArrowRight size={15} />
                        </a>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>

            {/* BLOCK 2: Separated Education & Leadership */}
            <div className="exp-page-block exp-page-block-divider">
              <div className="exp-col-header">
                <div className="exp-col-title-wrap">
                  <span className="exp-col-icon exp-col-icon-data">
                    <GraduationCap size={17} />
                  </span>
                  <h3 className="h3" style={{ fontSize: "20px", margin: 0 }}>
                    {uiCopy.experience.eduTitle[lang]}
                  </h3>
                </div>
                <span className="exp-count-pill">2022 – 2027</span>
              </div>

              <div className="exp-page-grid-2">
                {educationData.map((ed, idx) => (
                  <motion.article
                    key={ed.period}
                    className="card edu-card"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.08, ease: EASE_OUT }}
                  >
                    <div className="edu-card-top">
                      <strong className="edu-school">{ed.school}</strong>
                      <span className="tag tag-data">{ed.period}</span>
                    </div>
                    <div className="edu-degree">{ed.degree[lang]}</div>
                    <p className="edu-details">{ed.details[lang]}</p>
                  </motion.article>
                ))}
              </div>

              <div className="exp-clubs-grid-3">
                {associativeData.map((a, idx) => (
                  <motion.article
                    key={a.org}
                    className="card exp-club-card"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -3 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.36, delay: idx * 0.06, ease: EASE_OUT }}
                  >
                    <div className="exp-club-top">
                      <span className="exp-club-icon">
                        <Users size={14} />
                      </span>
                      <span className="mono timeline-meta">{a.period}</span>
                    </div>
                    <div className="exp-club-org">{a.org}</div>
                    <div className="exp-club-role">{a.role[lang]}</div>
                    <p className="exp-club-desc">{a.desc[lang]}</p>
                  </motion.article>
                ))}
              </div>

              <div className="card exp-lang-strip">
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span className="edu-highlight-icon" style={{ marginTop: 0 }}>
                    <Globe size={15} />
                  </span>
                  <strong style={{ fontSize: "14px" }}>
                    {lang === "fr" ? "Langues maîtrisées" : "Languages"}
                  </strong>
                </div>
                <span style={{ fontSize: "14px", color: "var(--ink-2)" }}>
                  {lang === "fr"
                    ? "Arabe (natif) · Français (courant) · Anglais (courant)"
                    : "Arabic (native) · French (fluent) · English (fluent)"}
                </span>
              </div>
            </div>
          </div>
        )}

        {compact && onViewAll && (
          <div style={{ marginTop: "32px", display: "flex", justifyContent: "center" }}>
            <button type="button" onClick={onViewAll} className="btn-ghost" style={{ padding: "11px 24px" }}>
              <span>{lang === "fr" ? "Voir le parcours complet & vie associative" : "View full experience & leadership"}</span>
              <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export function SkillsSection({ lang, onPreviewCv, compact = false, onViewAll }: SectionsProps) {
  const [skillFilter, setSkillFilter] = useState<ProjectFilter>("all");

  const filteredGroups = useMemo(() => {
    if (compact) {
      return COMPACT_SKILL_IDS
        .map((id) => skillGroupsData.find((g) => g.id === id))
        .filter((g): g is (typeof skillGroupsData)[number] => Boolean(g));
    }
    return skillGroupsData.filter((g) => skillFilter === "all" || g.domain === skillFilter);
  }, [skillFilter, compact]);

  return (
    <section id="competences" className={`section${!compact ? " section-page" : ""}`}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <div className="kicker">
            <Layers size={14} />
            <span>{uiCopy.skills.eyebrow[lang]}</span>
          </div>
          <h2 className="h2" style={{ marginBottom: "12px" }}>
            {lang === "fr" ? (
              <>
                Compétences &{" "}
                <span style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                  savoir-faire
                </span>
              </>
            ) : (
              <>
                Skills &{" "}
                <span style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                  Engineering Craft
                </span>
              </>
            )}
          </h2>
          <p className="lead" style={{ marginBottom: compact ? "32px" : "56px" }}>
            {compact
              ? (lang === "fr"
                  ? "Aperçu de mes expertises techniques majeures en IA / NLP, Architectures Big Data et Développement Full-Stack."
                  : "Core technical mastery across AI / NLP, Big Data streaming, and Full-Stack development.")
              : uiCopy.skills.subtitle[lang]}
          </p>

          {!compact && (
            <>
              <div className="filter-bar" role="group" aria-label={lang === "fr" ? "Filtrer les compétences" : "Filter skills"}>
                {uiCopy.projects.filters.map((f) => {
                  const active = skillFilter === f.key;
                  return (
                    <button
                      key={f.key}
                      type="button"
                      className="filter-btn"
                      aria-pressed={active}
                      onClick={() => setSkillFilter(f.key)}
                    >
                      {active && (
                        <motion.span
                          layoutId="skillFilterPill"
                          className="filter-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      {f.key === "all" ? (lang === "fr" ? "Toutes" : "All") : f.label[lang]}
                    </button>
                  );
                })}
              </div>

              <ContextualCvBar
                lang={lang}
                defaultDomain={skillFilter === "all" ? "dev" : skillFilter}
                onPreviewCv={onPreviewCv}
              />
            </>
          )}
        </motion.div>

        <div className="skills-grid">
          {filteredGroups.map((group, idx) => {
            const Icon = SKILL_ICON_MAP[group.id] ?? Layers;
            const visibleItems = compact ? group.items.slice(0, 7) : group.items;
            const extraCount = compact ? Math.max(0, group.items.length - 7) : 0;

            return (
              <motion.article
                layout
                key={group.id}
                className={`card card-pad skill-card skill-card-${group.domain}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: EASE_OUT }}
              >
                <div className="skill-card-head">
                  <span className={`skill-icon-box skill-icon-${group.domain}`}>
                    <Icon size={20} />
                  </span>
                  <div className="skill-card-badges">
                    <span className={`tag tag-${group.domain}`}>
                      {group.domain === "data" ? "Data" : group.domain === "ai" ? (lang === "fr" ? "IA / ML" : "AI / ML") : "Full-Stack"}
                    </span>
                    <span className="mono skill-count-badge">
                      {group.items.length} {lang === "fr" ? "outils" : "tools"}
                    </span>
                  </div>
                </div>

                <h3 className="h3" style={{ fontSize: "18.5px", margin: "0 0 6px" }}>{group.title[lang]}</h3>
                <p style={{ fontSize: "13.5px", color: "var(--ink-2)", margin: "0 0 14px", lineHeight: 1.55 }}>{group.subtitle[lang]}</p>

                <div className={`skill-accent-bar skill-accent-${group.domain}`} aria-hidden="true" />

                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {visibleItems.map((item, itemIdx) => (
                    <TechChip key={item} label={item} index={itemIdx} />
                  ))}
                  {extraCount > 0 && (
                    <span className="mono skill-more-chip">
                      +{extraCount}
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {compact && onViewAll && (
          <div style={{ marginTop: "32px", display: "flex", justifyContent: "center" }}>
            <button type="button" onClick={onViewAll} className="btn-ghost">
              <span>{lang === "fr" ? "Voir toutes les compétences & 8 certifications" : "Explore all skills & 8 certifications"}</span>
              <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export function CertificationsSection({ lang }: { lang: Lang }) {
  const { data: apiCerts } = useFetch<string>("/api/certifications");
  const certs = apiCerts.length ? apiCerts : certificationsData;

  return (
    <section id="certifications" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <div className="kicker">
            <Award size={14} />
            <span>{uiCopy.certifications.eyebrow[lang]}</span>
          </div>
          <h2 className="h2" style={{ marginBottom: "28px" }}>
            {lang === "fr" ? (
              <>
                Certifications{" "}
                <span style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                  vérifiées
                </span>
              </>
            ) : (
              <>
                Verified{" "}
                <span style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                  Credentials
                </span>
              </>
            )}
          </h2>
        </motion.div>

        <div className="cert-grid" style={{ marginBottom: "24px" }}>
          {certs.map((c, idx) => (
            <motion.div
              key={c}
              className="card cert-item"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
            >
              <ShieldCheck size={18} style={{ color: "#10b981", flexShrink: 0 }} />
              <span>{c}</span>
            </motion.div>
          ))}
        </div>

        <a href={profile.credly} target="_blank" rel="noreferrer" className="btn-ghost">
          <span>{uiCopy.certifications.cta[lang]}</span>
          <ExternalLink size={15} />
        </a>
      </div>
    </section>
  );
}
