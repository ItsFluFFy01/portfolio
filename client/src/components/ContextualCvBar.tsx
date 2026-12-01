import { useState } from "react";
import { Download, FileText } from "lucide-react";
import { cvProfiles, uiCopy } from "../data/portfolioData";
import { downloadCvPdf } from "../utils/cvActions";
import type { CvProfile, DomainKey, Lang } from "../types";

interface ContextualCvBarProps {
  lang: Lang;
  defaultDomain?: DomainKey;
  onPreviewCv?: (cv: CvProfile, cvLang: Lang) => void;
}

export default function ContextualCvBar({ lang, defaultDomain = "data" }: ContextualCvBarProps) {
  const [domainOverride, setDomainOverride] = useState<{ base: DomainKey; value: DomainKey } | null>(null);
  const [langOverride, setLangOverride] = useState<{ base: Lang; value: Lang } | null>(null);

  const selectedDomain = domainOverride?.base === defaultDomain ? domainOverride.value : defaultDomain;
  const cvLang = langOverride?.base === lang ? langOverride.value : lang;

  const activeCv = cvProfiles.find((c) => c.domain === selectedDomain) ?? cvProfiles[0];

  return (
    <div className="cv-strip">
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <span
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "10px",
            display: "grid",
            placeItems: "center",
            background: "var(--bg-alt)",
            border: "1px solid var(--border)",
            color: "var(--accent)",
            flexShrink: 0,
          }}
        >
          <FileText size={16} />
        </span>
        <div>
          <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--ink)" }}>{activeCv.title[cvLang]}</div>
          <div style={{ fontSize: "12.5px", color: "var(--ink-3)" }}>{uiCopy.cvHub.contextualPrompt[lang]}</div>
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" }}>
        <div className="lang-pill" role="group" aria-label={lang === "fr" ? "Domaine du CV" : "CV domain"}>
          {(["data", "dev"] as DomainKey[]).map((dom) => (
            <button
              key={dom}
              type="button"
              className={selectedDomain === dom || (dom === "data" && selectedDomain === "ai") ? "active" : ""}
              onClick={() => setDomainOverride({ base: defaultDomain, value: dom })}
            >
              {dom === "data" ? (lang === "fr" ? "Data & IA" : "Data & AI") : "Dev"}
            </button>
          ))}
        </div>

        <div className="lang-pill" role="group" aria-label={lang === "fr" ? "Langue du CV" : "CV language"}>
          <button
            type="button"
            className={cvLang === "fr" ? "active" : ""}
            onClick={() => setLangOverride({ base: lang, value: "fr" })}
          >
            FR
          </button>
          <button
            type="button"
            className={cvLang === "en" ? "active" : ""}
            onClick={() => setLangOverride({ base: lang, value: "en" })}
          >
            EN
          </button>
        </div>

        <button
          type="button"
          onClick={() => downloadCvPdf(activeCv.files[cvLang].path, activeCv.files[cvLang].filename)}
          className="btn-sm accent"
        >
          <Download size={13} />
          <span>PDF ({cvLang.toUpperCase()})</span>
        </button>
      </div>
    </div>
  );
}
