import { motion } from "framer-motion";
import { BookOpenCheck, ExternalLink } from "lucide-react";
import { uiCopy } from "../data/portfolioData";
import type { Lang } from "../types";

export default function Publication({ lang }: { lang: Lang }) {
  return (
    <section id="publication" className="section" style={{ paddingTop: "56px" }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="kicker">
            <BookOpenCheck size={14} />
            <span>{uiCopy.publication.eyebrow[lang]}</span>
          </div>

          <motion.div
            className="card pub-card"
            whileHover={{ y: -3 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <span className="tag tag-pub" style={{ marginBottom: "14px" }}>
                SoftwareX · Elsevier · Open Access
              </span>
              <h2 className="h2" style={{ fontSize: "clamp(24px, 3vw, 34px)", margin: "0 0 12px" }}>
                {uiCopy.publication.title[lang]}
              </h2>
              <p style={{ color: "var(--ink-2)", margin: "0 0 14px", fontSize: "15.5px" }}>
                {uiCopy.publication.summary[lang]}
              </p>
              <div style={{ fontSize: "13.5px", color: "var(--ink-3)", fontStyle: "italic", marginBottom: "18px" }}>
                {uiCopy.publication.authors[lang]}
              </div>
              <a
                href={uiCopy.publication.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: "10px 18px", fontSize: "13.5px" }}
              >
                <span>{uiCopy.publication.cta[lang]}</span>
                <ExternalLink size={14} />
              </a>
            </div>

            <div style={{ display: "grid", gap: "12px" }}>
              {uiCopy.publication.metrics.map((m, idx) => (
                <motion.div
                  key={m.value}
                  className="pub-metric"
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 3 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: 0.1 + idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <strong>{m.value}</strong>
                  <span>{m.label[lang]}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
