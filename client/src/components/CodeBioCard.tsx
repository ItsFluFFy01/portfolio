import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Terminal, Copy, Check, Sparkles } from "lucide-react";
import type { Lang } from "../types";

interface CodeBioCardProps {
  lang: Lang;
}

const codeSnippets = {
  fr: [
    `// ✨ lamyae_profile.ts`,
    `const lamyae: Engineer = {`,
    `  nom: "Lamyae Misbah",`,
    `  ecole: "ENSA El Jadida '27",`,
    `  specialites: [`,
    `    "Big Data & Kappa",`,
    `    "NLP & Multi-LLM RAG",`,
    `    "Full-Stack React/FastAPI"`,
    `  ],`,
    `  recherche: "SoftwareX (Elsevier)",`,
    `  disponible_pfe: true,`,
    `  statut: "Ready to build 🚀"`,
    `};`,
  ],
  en: [
    `// ✨ lamyae_profile.ts`,
    `const lamyae: Engineer = {`,
    `  name: "Lamyae Misbah",`,
    `  school: "ENSA El Jadida '27",`,
    `  focus: [`,
    `    "Big Data & Kappa",`,
    `    "NLP & Multi-LLM RAG",`,
    `    "Full-Stack React/FastAPI"`,
    `  ],`,
    `  research: "SoftwareX (Elsevier)",`,
    `  open_for_pfe: true,`,
    `  status: "Ready to build 🚀"`,
    `};`,
  ],
};

export default function CodeBioCard({ lang }: CodeBioCardProps) {
  const [copied, setCopied] = useState(false);
  const rawLines = useMemo(() => codeSnippets[lang] || codeSnippets.fr, [lang]);
  
  // Flatten text with linebreaks to calculate overall typewriter progression
  const fullText = useMemo(() => rawLines.join("\n"), [rawLines]);
  const [typingState, setTypingState] = useState<{ lang: Lang; index: number }>({ lang, index: 0 });

  const charIndex = typingState.lang === lang ? typingState.index : 0;

  useEffect(() => {
    if (charIndex < fullText.length) {
      const timeout = setTimeout(() => {
        // Fast typing speed with slight random variation for realism
        const step = fullText[charIndex] === "\n" ? 1 : Math.random() > 0.4 ? 2 : 1;
        setTypingState((prev) => ({
          lang,
          index: Math.min((prev.lang === lang ? prev.index : 0) + step, fullText.length),
        }));
      }, 22);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, fullText, lang]);

  const displayedText = fullText.slice(0, charIndex);
  const displayedLines = displayedText.split("\n");
  const isTypingDone = charIndex >= fullText.length;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      className="code-bio-card"
      initial={{ opacity: 0, scale: 0.88, y: -16, rotate: 1.5 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, scale: 1.02, boxShadow: "0 22px 44px var(--glow-a)" }}
    >
      <div className="code-bio-header">
        <div className="code-bio-dots">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>
        <div className="code-bio-title">
          <Terminal size={11} className="title-icon" />
          <span>profile.ts</span>
          {!isTypingDone && (
            <span className="typing-status-pill">
              <Sparkles size={9} /> typing...
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="code-bio-copy"
          aria-label="Copy code"
          title="Copier le code"
        >
          {copied ? <Check size={12} color="#10b981" /> : <Copy size={12} />}
        </button>
      </div>

      <div className="code-bio-body">
        <pre className="mono">
          <code>
            {displayedLines.map((line, idx) => {
              const isCurrentLine = idx === displayedLines.length - 1;
              let coloredLine = <span>{line}</span>;

              if (line.trim().startsWith("//")) {
                coloredLine = <span className="code-comment">{line}</span>;
              } else if (line.includes("const ") || line.includes("true")) {
                coloredLine = (
                  <span>
                    {line.split(/(const|true|Engineer)/g).map((part, pIdx) => {
                      if (part === "const" || part === "true") {
                        return <span key={pIdx} className="code-keyword">{part}</span>;
                      }
                      if (part === "Engineer") {
                        return <span key={pIdx} className="code-type">{part}</span>;
                      }
                      return part;
                    })}
                  </span>
                );
              } else if (line.includes('"')) {
                coloredLine = (
                  <span>
                    {line.split(/("[^"]*")/g).map((part, pIdx) => {
                      if (part.startsWith('"')) {
                        return <span key={pIdx} className="code-string">{part}</span>;
                      }
                      return part;
                    })}
                  </span>
                );
              }

              return (
                <div key={idx} className="code-line">
                  <span className="line-num">{idx + 1}</span>
                  <span className="line-content">
                    {coloredLine}
                    {isCurrentLine && !isTypingDone && (
                      <span className="code-cursor" />
                    )}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </motion.div>
  );
}
