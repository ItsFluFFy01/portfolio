import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") ?? "*" }));
app.use(express.json());

import { projects, experience, certifications } from "./data";
import { getAdminEmailHtml, getSenderConfirmationEmailHtml } from "./emailTemplates";

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.get("/api/projects", (_req, res) => res.json(projects));
app.get("/api/experience", (_req, res) => res.json(experience));
app.get("/api/certifications", (_req, res) => res.json(certifications));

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

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS },
    });

    // 1. Email professionnel envoyé à Lamyae Misbah
    const adminMailPromise = transporter.sendMail({
      from: `"Portfolio - ${name}" <${process.env.MAIL_USER}>`,
      to: process.env.MAIL_USER,
      replyTo: email,
      subject: `🚀 Nouveau message de ${name} (${email}) — Portfolio`,
      text: `Nouveau message reçu depuis votre portfolio :\n\nNom: ${name}\nEmail: ${email}\nDate: ${formattedDate}\n\nMessage:\n${message}`,
      html: getAdminEmailHtml({ name, email, message }, formattedDate),
    });

    // 2. Accusé de réception & confirmation automatique et professionnel envoyé au contact
    const confirmationMailPromise = transporter.sendMail({
      from: `"Lamyae Misbah" <${process.env.MAIL_USER}>`,
      to: email,
      replyTo: process.env.MAIL_USER,
      subject: `✨ Accusé de réception : Merci pour votre message — Lamyae Misbah`,
      text: `Bonjour ${name},\n\nMerci d'avoir pris le temps de me contacter via mon portfolio !\n\nJe vous confirme avoir bien reçu votre message. Je m'engage à le lire avec attention et à vous apporter une réponse personnalisée sous 24 à 48 heures.\n\nRappel de votre message :\n"${message}"\n\nBien cordialement,\nLamyae Misbah\nData Engineer & AI Developer · ENSA El Jadida\nLinkedIn : https://www.linkedin.com/in/lamyae-misbah-5ab274321/`,
      html: getSenderConfirmationEmailHtml({ name, email, message }, formattedDate),
    });

    await Promise.all([adminMailPromise, confirmationMailPromise]);

    console.log(`[Contact] E-mails envoyés avec succès : notification à l'admin et accusé de réception à ${email} (${name})`);
    res.json({ ok: true });
  } catch (err) {
    console.error("[Contact] Erreur lors de l'envoi des e-mails:", err);
    res.status(500).json({ error: "Envoi impossible pour le moment." });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API sur http://localhost:${PORT}`));