import dns from "node:dns";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dns.setDefaultResultOrder("ipv4first");
dotenv.config();

const app = express();
const rawCorsOrigins = (process.env.CORS_ORIGIN ?? "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const vercelOriginPattern = /^https:\/\/portfolio-[a-z0-9-]+\.vercel\.app$/i;

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        rawCorsOrigins.length === 0 ||
        rawCorsOrigins.includes("*") ||
        rawCorsOrigins.includes(origin) ||
        vercelOriginPattern.test(origin)
      ) {
        callback(null, true);
      } else {
        callback(null, false);
      }
    },
  })
);
app.use(express.json());

import { projects, experience, certifications } from "./data";
import { getAdminEmailHtml, getSenderConfirmationEmailHtml } from "./emailTemplates";

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.get("/api/projects", (_req, res) => res.json(projects));
app.get("/api/experience", (_req, res) => res.json(experience));
app.get("/api/certifications", (_req, res) => res.json(certifications));

function createGmailTransporter() {
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    requireTLS: true,
    auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}

async function sendViaBrevo(payload: {
  sender: { name: string; email: string };
  to: Array<{ email: string; name?: string }>;
  replyTo?: { email: string; name?: string };
  subject: string;
  textContent: string;
  htmlContent: string;
}) {
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY ?? "",
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const details = await response.text().catch(() => "");
    throw new Error(`Brevo API ${response.status}: ${details}`);
  }
}

app.get("/api/mail-check", async (_req, res) => {
  if (process.env.BREVO_API_KEY && process.env.MAIL_USER) {
    return res.json({ ok: true, provider: "brevo-http" });
  }
  if (!process.env.MAIL_USER || !process.env.MAIL_PASS) {
    return res.status(500).json({ ok: false, code: "MISSING_ENV", message: "MAIL_USER or MAIL_PASS missing" });
  }
  try {
    const transporter = createGmailTransporter();
    await transporter.verify();
    return res.json({ ok: true, provider: "gmail-smtp-587" });
  } catch (err) {
    const e = err as { code?: string; responseCode?: number; command?: string; message?: string };
    console.error("[MailCheck] SMTP verify error:", e);
    return res.status(500).json({
      ok: false,
      code: e.code ?? "SMTP_ERROR",
      responseCode: e.responseCode,
      command: e.command,
      message: e.message ?? "Unknown SMTP error",
    });
  }
});

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Tous les champs sont requis." });
  }

  const now = new Date();
  const formattedDate = now.toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Casablanca",
  });

  if (!process.env.MAIL_USER || (!process.env.MAIL_PASS && !process.env.BREVO_API_KEY)) {
    console.error("[Contact] MAIL_USER ou credentials email manquants.");
    return res.status(500).json({ error: "Configuration email manquante sur le serveur." });
  }

  const adminSubject = `🚀 Nouveau message de ${name} (${email}) — Portfolio`;
  const adminText = `Nouveau message reçu depuis votre portfolio :\n\nNom: ${name}\nEmail: ${email}\nDate: ${formattedDate}\n\nMessage:\n${message}`;
  const adminHtml = getAdminEmailHtml({ name, email, message }, formattedDate);

  const confirmSubject = `✨ Accusé de réception : Merci pour votre message — Lamyae Misbah`;
  const confirmText = `Bonjour ${name},\n\nMerci d'avoir pris le temps de me contacter via mon portfolio !\n\nJe vous confirme avoir bien reçu votre message. Je m'engage à le lire avec attention et à vous apporter une réponse personnalisée sous 24 à 48 heures.\n\nRappel de votre message :\n"${message}"\n\nBien cordialement,\nLamyae Misbah\nData Engineer & AI Developer · ENSA El Jadida\nLinkedIn : https://www.linkedin.com/in/lamyae-misbah-5ab274321/`;
  const confirmHtml = getSenderConfirmationEmailHtml({ name, email, message }, formattedDate);

  try {
    if (process.env.BREVO_API_KEY) {
      await Promise.all([
        sendViaBrevo({
          sender: { name: `Portfolio - ${name}`, email: process.env.MAIL_USER },
          to: [{ email: process.env.MAIL_USER, name: "Lamyae Misbah" }],
          replyTo: { email, name },
          subject: adminSubject,
          textContent: adminText,
          htmlContent: adminHtml,
        }),
        sendViaBrevo({
          sender: { name: "Lamyae Misbah", email: process.env.MAIL_USER },
          to: [{ email, name }],
          replyTo: { email: process.env.MAIL_USER, name: "Lamyae Misbah" },
          subject: confirmSubject,
          textContent: confirmText,
          htmlContent: confirmHtml,
        }),
      ]);
    } else {
      const transporter = createGmailTransporter();

      // 1. Email professionnel envoyé à Lamyae Misbah
      const adminMailPromise = transporter.sendMail({
        from: `"Portfolio - ${name}" <${process.env.MAIL_USER}>`,
        to: process.env.MAIL_USER,
        replyTo: email,
        subject: adminSubject,
        text: adminText,
        html: adminHtml,
      });

      // 2. Accusé de réception & confirmation automatique et professionnel envoyé au contact
      const confirmationMailPromise = transporter.sendMail({
        from: `"Lamyae Misbah" <${process.env.MAIL_USER}>`,
        to: email,
        replyTo: process.env.MAIL_USER,
        subject: confirmSubject,
        text: confirmText,
        html: confirmHtml,
      });

      await Promise.all([adminMailPromise, confirmationMailPromise]);
    }

    console.log(`[Contact] E-mails envoyés avec succès : notification à l'admin et accusé de réception à ${email} (${name})`);
    res.json({ ok: true });
  } catch (err) {
    const e = err as { code?: string; message?: string };
    console.error("[Contact] Erreur lors de l'envoi des e-mails:", err);
    res.status(500).json({ error: `Envoi impossible pour le moment (${e.code ?? "MAIL_ERROR"}).` });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API sur http://localhost:${PORT}`));