import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, Copy, ExternalLink, Mail, MapPin, Phone, Send } from "lucide-react";
import { API } from "../api";
import { profile, uiCopy } from "../data/portfolioData";
import type { Lang } from "../types";

export default function Contact({ lang }: { lang: Lang }) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  useEffect(() => {
    fetch(`${API}/api/health`).catch(() => {});
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setServerError(null);
    try {
      const r = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!r.ok) {
        const errData = (await r.json().catch(() => null)) as { error?: string } | null;
        if (errData?.error) {
          setServerError(errData.error);
        }
        throw new Error(errData?.error || "Request failed");
      }
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  function copyValue(kind: "email" | "phone", value: string) {
    navigator.clipboard?.writeText(value);
    setCopiedField(kind);
    setTimeout(() => setCopiedField(null), 1800);
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <div className="kicker">
            <Mail size={14} />
            <span>{uiCopy.contact.eyebrow[lang]}</span>
          </div>
          <h2 className="h2" style={{ marginBottom: "12px" }}>
            {lang === "fr" ? (
              <>
                Discutons de votre prochain{" "}
                <span style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                  projet ou PFE
                </span>
              </>
            ) : (
              <>
                Let&apos;s Discuss Your Next{" "}
                <span style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                  PFE or Project
                </span>
              </>
            )}
          </h2>
          <p className="lead" style={{ marginBottom: "32px" }}>{uiCopy.contact.subtitle[lang]}</p>
        </motion.div>

        <div className="contact-grid">
          <div style={{ display: "grid", gap: "14px" }}>
            <div className="card contact-info-item" style={{ justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px", minWidth: 0 }}>
                <div className="contact-icon" style={{ background: "rgba(124, 58, 237, 0.12)", color: "var(--accent)" }}>
                  <Mail size={18} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: "12px", color: "var(--ink-3)" }}>Email</div>
                  <a href={`mailto:${profile.email}`} style={{ color: "var(--ink)", textDecoration: "none", fontWeight: 600, fontSize: "14.5px", wordBreak: "break-all" }}>
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => copyValue("email", profile.email)}
                aria-label="Copy email"
                title={uiCopy.contact.copied[lang]}
              >
                {copiedField === "email" ? <Check size={15} style={{ color: "#10b981" }} /> : <Copy size={15} />}
              </button>
            </div>

            <div className="card contact-info-item" style={{ justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div className="contact-icon" style={{ background: "rgba(14, 165, 233, 0.12)", color: "var(--accent-2)" }}>
                  <Phone size={18} />
                </div>
                <div>
                  <div style={{ fontSize: "12px", color: "var(--ink-3)" }}>{lang === "fr" ? "Téléphone" : "Phone"}</div>
                  <span style={{ fontWeight: 600, fontSize: "14.5px" }}>{profile.phone}</span>
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => copyValue("phone", profile.phone)}
                aria-label="Copy phone"
              >
                {copiedField === "phone" ? <Check size={15} style={{ color: "#10b981" }} /> : <Copy size={15} />}
              </button>
            </div>

            <div className="card contact-info-item" style={{ justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div className="contact-icon" style={{ background: "rgba(245, 158, 11, 0.12)", color: "var(--accent-3)" }}>
                  <MapPin size={18} />
                </div>
                <div>
                  <div style={{ fontSize: "12px", color: "var(--ink-3)" }}>{lang === "fr" ? "Localisation" : "Location"}</div>
                  <span style={{ fontWeight: 600, fontSize: "14.5px" }}>{profile.location[lang]}</span>
                </div>
              </div>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-sm">
                <span>LinkedIn</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <form className="card card-pad" style={{ display: "grid", gap: "14px" }} onSubmit={submit}>
            <input className="field" name="name" placeholder={uiCopy.contact.namePlaceholder[lang]} required />
            <input className="field" name="email" type="email" placeholder={uiCopy.contact.emailPlaceholder[lang]} required />
            <textarea className="field" name="message" placeholder={uiCopy.contact.msgPlaceholder[lang]} rows={5} required />

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginTop: "4px" }}>
              <button type="submit" className="btn-primary" disabled={status === "sending"}>
                <Send size={15} />
                <span>{status === "sending" ? uiCopy.contact.sendingBtn[lang] : uiCopy.contact.sendBtn[lang]}</span>
              </button>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: "13.5px", color: "var(--accent)", textDecoration: "none", fontWeight: 600 }}
              >
                {lang === "fr" ? "Voir mon profil GitHub →" : "View GitHub Profile →"}
              </a>
            </div>

            {status === "ok" && (
              <p role="status" style={{ margin: 0, color: "#10b981", fontSize: "14px", fontWeight: 600 }}>
                {uiCopy.contact.okMsg[lang]}
              </p>
            )}
            {status === "error" && (
              <p role="alert" style={{ margin: 0, color: "var(--rose)", fontSize: "14px" }}>
                {serverError ?? uiCopy.contact.errMsg[lang]}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
