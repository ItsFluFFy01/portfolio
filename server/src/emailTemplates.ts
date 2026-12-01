export interface ContactEmailData {
  name: string;
  email: string;
  message: string;
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function getAdminEmailHtml(data: ContactEmailData, formattedDate: string): string {
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br/>");

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nouveau message de contact - Portfolio</title>
</head>
<body style="margin: 0; padding: 0; background-color: #0f172a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #0f172a; padding: 36px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width: 600px; width: 100%; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.35);">
          
          <!-- En-tête -->
          <tr>
            <td style="background: linear-gradient(135deg, #4338ca 0%, #6366f1 50%, #2563eb 100%); padding: 32px 36px; text-align: left;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <div style="display: inline-block; background-color: rgba(255, 255, 255, 0.2); border: 1px solid rgba(255, 255, 255, 0.35); padding: 5px 12px; border-radius: 999px; font-size: 11.5px; font-weight: 700; color: #ffffff; letter-spacing: 0.06em; text-transform: uppercase;">
                      🚀 Portfolio Contact
                    </div>
                    <h1 style="margin: 14px 0 6px; font-size: 24px; font-weight: 800; color: #ffffff; letter-spacing: -0.02em;">
                      Nouveau message de ${safeName}
                    </h1>
                    <p style="margin: 0; font-size: 13.5px; color: rgba(255, 255, 255, 0.85);">
                      Reçu via le formulaire de contact de votre portfolio en ligne
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Informations Expéditeur -->
          <tr>
            <td style="padding: 28px 36px 16px; background-color: #ffffff;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px 20px;">
                <tr>
                  <td style="padding-bottom: 10px;">
                    <strong style="font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b;">Expéditeur</strong>
                    <div style="font-size: 16px; font-weight: 700; color: #0f172a; margin-top: 2px;">
                      ${safeName}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom: 10px;">
                    <strong style="font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b;">Email</strong>
                    <div style="font-size: 14.5px; font-weight: 600; margin-top: 2px;">
                      <a href="mailto:${safeEmail}" style="color: #4f46e5; text-decoration: none;">${safeEmail}</a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong style="font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b;">Date & Heure</strong>
                    <div style="font-size: 13.5px; color: #334155; margin-top: 2px;">
                      📅 ${formattedDate}
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Corps du Message -->
          <tr>
            <td style="padding: 12px 36px 28px; background-color: #ffffff;">
              <strong style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; display: block; margin-bottom: 8px;">
                Contenu du message
              </strong>
              <div style="background-color: #ffffff; border-left: 4px solid #6366f1; border-top: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; font-size: 15px; line-height: 1.7; color: #1e293b; white-space: pre-wrap; word-break: break-word;">
${safeMessage}
              </div>

              <!-- Bouton Répondre -->
              <div style="margin-top: 28px; text-align: center;">
                <a href="mailto:${safeEmail}?subject=RE: Votre message via portfolio - Lamyae Misbah" style="display: inline-block; background: linear-gradient(135deg, #4f46e5 0%, #2563eb 100%); color: #ffffff; text-decoration: none; font-size: 14.5px; font-weight: 700; padding: 13px 32px; border-radius: 999px; box-shadow: 0 4px 14px rgba(79, 70, 229, 0.4);">
                  ✉️ Répondre directement à ${safeName}
                </a>
              </div>
            </td>
          </tr>

          <!-- Pied de page -->
          <tr>
            <td style="background-color: #f1f5f9; padding: 20px 36px; text-align: center; border-top: 1px solid #e2e8f0;">
              <p style="margin: 0; font-size: 12.5px; color: #64748b;">
                Ce courriel a été généré automatiquement par le portfolio de <strong>Lamyae Misbah</strong>.<br/>
                Cycle Ingénieur 2ITE · ENSA El Jadida (2027)
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

export function getSenderConfirmationEmailHtml(data: ContactEmailData, formattedDate: string): string {
  const safeName = escapeHtml(data.name);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br/>");

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Accusé de réception - Lamyae Misbah</title>
</head>
<body style="margin: 0; padding: 0; background-color: #070a18; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #334155;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #070a18; padding: 36px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width: 600px; width: 100%; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 24px 50px rgba(0,0,0,0.5);">
          
          <!-- En-tête élégant violet/indigo -->
          <tr>
            <td style="background: linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4338ca 100%); padding: 36px 40px; text-align: left;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <!-- Monogramme LM -->
                    <div style="display: inline-block; width: 38px; height: 38px; line-height: 38px; background: linear-gradient(135deg, #6366f1, #38bdf8); border-radius: 10px; text-align: center; color: #ffffff; font-weight: 800; font-size: 15px; margin-bottom: 16px; box-shadow: 0 4px 12px rgba(99,102,241,0.4);">
                      LM
                    </div>
                    <h1 style="margin: 0 0 6px; font-size: 23px; font-weight: 800; color: #ffffff; letter-spacing: -0.02em;">
                      Lamyae Misbah
                    </h1>
                    <p style="margin: 0; font-size: 13.5px; color: #cbd5e1; font-weight: 500;">
                      Data Engineer &amp; AI Developer · Élève Ingénieure ENSAJ (Promo 2027)
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Contenu principal -->
          <tr>
            <td style="padding: 36px 40px 24px; background-color: #ffffff;">
              <h2 style="margin: 0 0 16px; font-size: 19px; font-weight: 700; color: #0f172a;">
                Bonjour ${safeName},
              </h2>

              <p style="margin: 0 0 16px; font-size: 15px; line-height: 1.7; color: #334155;">
                Je vous remercie chaleureusement d'avoir pris le temps de me contacter via mon portfolio !
              </p>

              <p style="margin: 0 0 20px; font-size: 15px; line-height: 1.7; color: #334155;">
                Je vous confirme que votre message a bien été transmis dans ma boîte de réception. Je m'engage à le lire avec attention et à vous répondre dans les plus brefs délais, généralement <strong>sous 24 à 48 heures</strong>.
              </p>

              <!-- Carte Récapitulatif du message envoyé -->
              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px 24px; margin: 24px 0;">
                <div style="font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; margin-bottom: 8px;">
                  📋 Récapitulatif de votre message (${formattedDate}) :
                </div>
                <div style="font-size: 14px; line-height: 1.65; color: #1e293b; font-style: italic; border-left: 3px solid #6366f1; padding-left: 14px; word-break: break-word;">
                  &laquo; ${safeMessage} &raquo;
                </div>
              </div>

              <!-- Statut PFE & Spécialités -->
              <div style="background: linear-gradient(135deg, rgba(99,102,241,0.06) 0%, rgba(56,189,248,0.06) 100%); border: 1px solid rgba(99,102,241,0.22); border-radius: 12px; padding: 18px 22px; margin: 24px 0;">
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                  <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background-color: #10b981;"></span>
                  <strong style="font-size: 13.5px; color: #047857; text-transform: uppercase; letter-spacing: 0.03em;">
                    Actuellement à la recherche d'un stage PFE (2027)
                  </strong>
                </div>
                <p style="margin: 0; font-size: 13px; line-height: 1.6; color: #475569;">
                  Spécialisée en <strong>Data Engineering</strong> (Pipelines Big Data streaming &amp; batch, Kafka, NiFi, Spark), <strong>Intelligence Artificielle</strong> (Architectures RAG, NLP, Multi-LLM, MLOps) et <strong>Développement Web &amp; Mobile Full-Stack</strong>.
                </p>
              </div>

              <p style="margin: 0 0 24px; font-size: 14.5px; line-height: 1.65; color: #334155;">
                En attendant mon retour, vous pouvez consulter mon parcours et mes accréditations vérifiées :
              </p>

              <!-- Liens rapides / boutons -->
              <table role="presentation" cellspacing="0" cellpadding="0" style="margin-bottom: 12px;">
                <tr>
                  <td style="padding-right: 12px; padding-bottom: 10px;">
                    <a href="https://www.linkedin.com/in/lamyae-misbah-5ab274321/" style="display: inline-block; background-color: #0a66c2; color: #ffffff; text-decoration: none; font-size: 13px; font-weight: 700; padding: 10px 18px; border-radius: 8px;">
                      💼 Profil LinkedIn
                    </a>
                  </td>
                  <td style="padding-right: 12px; padding-bottom: 10px;">
                    <a href="https://lnkd.in/eQEZRpZx" style="display: inline-block; background-color: #f1f5f9; color: #334155; text-decoration: none; font-size: 13px; font-weight: 700; padding: 10px 18px; border-radius: 8px; border: 1px solid #cbd5e1;">
                      🏆 Badges Credly
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin: 28px 0 6px; font-size: 15px; color: #0f172a;">
                Bien cordialement,
              </p>
              <div style="font-size: 16px; font-weight: 800; color: #4338ca;">
                Lamyae Misbah
              </div>
              <div style="font-size: 13px; color: #64748b; margin-top: 2px;">
                Élève Ingénieure en 5ème année · Cycle 2ITE<br/>
                École Nationale des Sciences Appliquées d'El Jadida (ENSAJ)<br/>
                Auteure publiée chez <em>SoftwareX (Elsevier)</em>
              </div>
            </td>
          </tr>

          <!-- Pied de page -->
          <tr>
            <td style="background-color: #f8fafc; padding: 20px 40px; text-align: center; border-top: 1px solid #e2e8f0;">
              <p style="margin: 0 0 6px; font-size: 12px; color: #64748b;">
                📧 <a href="mailto:misbahlamiae23@gmail.com" style="color: #4f46e5; text-decoration: none;">misbahlamiae23@gmail.com</a> &nbsp;|&nbsp; 
                📞 +212 660 962 360 &nbsp;|&nbsp; 
                📍 Casablanca, Maroc
              </p>
              <p style="margin: 0; font-size: 11px; color: #94a3b8;">
                Ceci est un accusé de réception automatique confirmant la réception de votre demande.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}
