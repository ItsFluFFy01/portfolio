import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BrainCircuit,
  Briefcase,
  Code2,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  User,
  X,
} from "lucide-react";
import { cvProfiles, profile, uiCopy } from "../data/portfolioData";
import { downloadCvPdf } from "../utils/cvActions";
import type { CvProfile, DomainKey, Lang } from "../types";

interface CvHubProps {
  lang: Lang;
  previewState: { cv: CvProfile; cvLang: Lang } | null;
  onPreviewChange: (state: { cv: CvProfile; cvLang: Lang } | null) => void;
  modalOnly?: boolean;
}

const domainIcons: Record<DomainKey, typeof Database> = {
  data: Database,
  ai: BrainCircuit,
  dev: Code2,
};

export default function CvHub({ lang, previewState, onPreviewChange, modalOnly = false }: CvHubProps) {
  const [langOverrides, setLangOverrides] = useState<{ siteLang: Lang; map: Partial<Record<DomainKey, Lang>> }>({
    siteLang: lang,
    map: {},
  });
  const [modalView, setModalView] = useState<"summary" | "pdf">("summary");

  const getCardLang = (domain: DomainKey): Lang =>
    langOverrides.siteLang === lang ? (langOverrides.map[domain] ?? lang) : lang;

  const setCardLang = (domain: DomainKey, next: Lang) =>
    setLangOverrides((prev) => ({
      siteLang: lang,
      map: { ...(prev.siteLang === lang ? prev.map : {}), [domain]: next },
    }));

  const modalEl = (
    <AnimatePresence>
      {previewState && (
            <motion.div
              className="modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => onPreviewChange(null)}
            >
              <motion.div
                className="modal-panel cv-modal-panel"
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.22 }}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={previewState.cv.title[previewState.cvLang]}
              >
                <div className="cv-modal-head">
                  <div className="cv-modal-top-row">
                    <span className={`tag tag-${previewState.cv.domain}`}>
                      {previewState.cv.badge[previewState.cvLang]}
                    </span>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => onPreviewChange(null)}
                      aria-label="Close modal"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="cv-modal-identity">
                    <h3 className="h3">{profile.fullName}</h3>
                    <div className="cv-modal-headline">
                      {previewState.cv.headline[previewState.cvLang]}
                    </div>
                    <div className="cv-modal-meta">
                      <span className="cv-modal-meta-item">
                        <MapPin size={13} />
                        {profile.location[previewState.cvLang]}
                      </span>
                      <span className="cv-modal-meta-item">
                        <Phone size={13} />
                        {profile.phone}
                      </span>
                      <span className="cv-modal-meta-item">
                        <Mail size={13} />
                        {profile.email}
                      </span>
                    </div>
                  </div>

                  <div className="cv-modal-toolbar">
                    <div className="cv-modal-toolbar-group">
                      <div className="lang-pill">
                        <button
                          type="button"
                          className={modalView === "summary" ? "active" : ""}
                          onClick={() => setModalView("summary")}
                        >
                          {lang === "fr" ? "Résumé" : "Summary"}
                        </button>
                        <button
                          type="button"
                          className={modalView === "pdf" ? "active" : ""}
                          onClick={() => setModalView("pdf")}
                        >
                          PDF
                        </button>
                      </div>

                      <div className="lang-pill">
                        <button
                          type="button"
                          className={previewState.cvLang === "fr" ? "active" : ""}
                          onClick={() => onPreviewChange({ ...previewState, cvLang: "fr" })}
                        >
                          FR
                        </button>
                        <button
                          type="button"
                          className={previewState.cvLang === "en" ? "active" : ""}
                          onClick={() => onPreviewChange({ ...previewState, cvLang: "en" })}
                        >
                          EN
                        </button>
                      </div>
                    </div>

                    <div className="cv-modal-toolbar-group">
                      <a
                        href={previewState.cv.files[previewState.cvLang].path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-sm"
                        style={{ padding: "8px 13px" }}
                      >
                        <ExternalLink size={14} />
                        <span>{lang === "fr" ? "Ouvrir" : "Open"}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => downloadCvPdf(previewState.cv.files[previewState.cvLang].path, previewState.cv.files[previewState.cvLang].filename)}
                        className="btn-sm accent"
                        style={{ padding: "8px 15px" }}
                      >
                        <Download size={14} />
                        <span>PDF ({previewState.cvLang.toUpperCase()})</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="cv-modal-body">
                  {modalView === "pdf" ? (
                    <iframe
                      src={previewState.cv.files[previewState.cvLang].path}
                      title={previewState.cv.title[previewState.cvLang]}
                      style={{
                        width: "100%",
                        height: "65vh",
                        border: "1px solid var(--border)",
                        borderRadius: "14px",
                        background: "#fff",
                      }}
                    />
                  ) : (
                    <div className="cv-sheet">
                      <section>
                        <div className="cv-sec-head">
                          <h4 className="cv-sec-title">
                            <User size={13} />
                            <span>{previewState.cvLang === "fr" ? "Profil" : "Profile"}</span>
                          </h4>
                          <span className="cv-sec-line" />
                        </div>
                        <p className="cv-summary-box" style={{ margin: 0 }}>
                          {previewState.cv.summary[previewState.cvLang]}
                        </p>
                      </section>

                      <section>
                        <div className="cv-sec-head">
                          <h4 className="cv-sec-title">
                            <Layers size={13} />
                            <span>{previewState.cvLang === "fr" ? "Compétences clés" : "Core Skills"}</span>
                          </h4>
                          <span className="cv-sec-line" />
                        </div>
                        <div className="cv-skills-stack">
                          {previewState.cv.keySkills.map((sk) => (
                            <div key={sk.items} className="cv-skill-row">
                              <div className="cv-skill-cat">{sk.label[previewState.cvLang]}</div>
                              <div className="cv-skill-chips">
                                {sk.items.split(/,\s*(?![^()]*\))/).map((item) => (
                                  <span key={item} className="cv-skill-chip">
                                    {item.trim()}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>

                      <section>
                        <div className="cv-sec-head">
                          <h4 className="cv-sec-title">
                            <Briefcase size={13} />
                            <span>{previewState.cvLang === "fr" ? "Expérience" : "Experience"}</span>
                          </h4>
                          <span className="cv-sec-line" />
                        </div>
                        <div className="cv-exp-stack">
                          {previewState.cv.experience.map((exp) => (
                            <div key={exp.org} className="cv-exp-card">
                              <div className="cv-exp-top">
                                <div>
                                  <div className="cv-exp-role">{exp.role[previewState.cvLang]}</div>
                                  <div className="cv-exp-org">{exp.org}</div>
                                </div>
                                <span className="mono cv-exp-period">{exp.period[previewState.cvLang]}</span>
                              </div>
                              <ul className="cv-exp-bullets">
                                {exp.bullets[previewState.cvLang].map((b) => (
                                  <li key={b}>{b}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </section>

                      <section>
                        <div className="cv-sec-head">
                          <h4 className="cv-sec-title">
                            <FolderGit2 size={13} />
                            <span>{previewState.cvLang === "fr" ? "Projets sélectionnés" : "Selected Projects"}</span>
                          </h4>
                          <span className="cv-sec-line" />
                        </div>
                        <div className="cv-proj-grid">
                          {previewState.cv.featuredProjects.map((fp) => (
                            <div key={fp.name} className="cv-proj-card">
                              <div>
                                <div className="cv-proj-name">{fp.name}</div>
                                <div className="cv-proj-detail">{fp.detail[previewState.cvLang]}</div>
                              </div>
                              <div className="cv-proj-techs">
                                {fp.tech.split("·").map((t) => (
                                  <span key={t} className="mono cv-proj-tech-pill">
                                    {t.trim()}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>

                      <section>
                        <div className="cv-sec-head">
                          <h4 className="cv-sec-title">
                            <Award size={13} />
                            <span>{previewState.cvLang === "fr" ? "Formation & Certifications" : "Education & Certifications"}</span>
                          </h4>
                          <span className="cv-sec-line" />
                        </div>
                        <div className="cv-edu-cert-grid">
                          <div className="cv-edu-box">
                            <GraduationCap size={16} style={{ color: "var(--accent)", flexShrink: 0 }} />
                            <span>{profile.school[previewState.cvLang]}</span>
                          </div>
                          <div className="cv-cert-grid">
                            {previewState.cv.certifications.map((c) => (
                              <span key={c} className="cv-cert-chip">
                                <Award size={14} style={{ color: "#10b981", flexShrink: 0 }} />
                                <span>{c}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      </section>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
  );

  if (modalOnly) return modalEl;

  return (
    <section id="cv" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <div className="kicker">
            <FileText size={14} />
            <span>{uiCopy.cvHub.eyebrow[lang]}</span>
          </div>
          <h2 className="h2" style={{ marginBottom: "12px" }}>
            {lang === "fr" ? (
              <>
                Télécharger le CV{" "}
                <span style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                  adapté à votre équipe
                </span>
              </>
            ) : (
              <>
                Download the CV{" "}
                <span style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                  Tailored to Your Team
                </span>
              </>
            )}
          </h2>
          <p className="lead" style={{ marginBottom: "32px" }}>{uiCopy.cvHub.subtitle[lang]}</p>
        </motion.div>

        <div className="cv-grid">
          {cvProfiles.map((cv, idx) => {
            const cvLang = getCardLang(cv.domain);
            const Icon = domainIcons[cv.domain];

            return (
              <motion.article
                key={cv.domain}
                className="card cv-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                    <span className={`tag tag-${cv.domain}`}>
                      <Icon size={13} />
                      <span>{cv.badge[cvLang]}</span>
                    </span>

                    <div className="lang-pill" role="group" aria-label={`Language for ${cv.domain} CV`}>
                      <button
                        type="button"
                        className={cvLang === "fr" ? "active" : ""}
                        onClick={() => setCardLang(cv.domain, "fr")}
                      >
                        FR
                      </button>
                      <button
                        type="button"
                        className={cvLang === "en" ? "active" : ""}
                        onClick={() => setCardLang(cv.domain, "en")}
                      >
                        EN
                      </button>
                    </div>
                  </div>

                  <h3 className="h3" style={{ fontSize: "21px", margin: "0 0 8px" }}>{cv.title[cvLang]}</h3>
                  <p style={{ fontSize: "14px", color: "var(--ink-2)", margin: "0 0 16px" }}>{cv.summary[cvLang]}</p>

                  <div style={{ marginBottom: "16px" }}>
                    <div style={{ fontSize: "11.5px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--ink-3)", marginBottom: "8px" }}>
                      {cvLang === "fr" ? "Postes ciblés" : "Target Roles"}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {cv.targetRoles[cvLang].map((role) => (
                        <span key={role} className="tech-chip">
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: "11.5px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--ink-3)", marginBottom: "8px" }}>
                      {cvLang === "fr" ? "Projets inclus" : "Highlighted Projects"}
                    </div>
                    <div style={{ display: "grid", gap: "6px" }}>
                      {cv.featuredProjects.slice(0, 3).map((fp) => (
                        <div
                          key={fp.name}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "8px",
                            fontSize: "13px",
                            padding: "8px 12px",
                            borderRadius: "10px",
                            background: "var(--bg-alt)",
                            border: "1px solid var(--border)",
                          }}
                        >
                          <span style={{ fontWeight: 600 }}>{fp.name}</span>
                          <span className="mono" style={{ fontSize: "11px", color: "var(--ink-3)" }}>
                            {fp.tech.split("·")[0].trim()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="cv-card-actions">
                  <button
                    type="button"
                    className="btn-sm"
                    style={{ justifyContent: "center", padding: "10px 14px" }}
                    onClick={() => {
                      setModalView("summary");
                      onPreviewChange({ cv, cvLang });
                    }}
                  >
                    <Eye size={14} />
                    <span>{uiCopy.cvHub.previewBtn[lang]}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadCvPdf(cv.files[cvLang].path, cv.files[cvLang].filename)}
                    className="btn-sm accent"
                    style={{ justifyContent: "center", padding: "10px 14px" }}
                  >
                    <Download size={14} />
                    <span>
                      {uiCopy.cvHub.downloadBtn[lang]} ({cvLang.toUpperCase()})
                    </span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
      {modalEl}
    </section>
  );
}
