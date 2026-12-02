import {
  escapeHtml,
  formatDateFr,
  htmlResponse,
  sendEmail,
  verifyBookingToken,
} from "./_lib.js";

function renderPage(title, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>${escapeHtml(title)} — Little Italy Carpentras</title>
  <style>
    body{margin:0;background:#faf6f0;color:#1e1916;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;padding:20px;}
    .card{background:#fff;border:1px solid #e5ddd1;border-radius:18px;max-width:480px;width:100%;padding:32px;box-shadow:0 12px 32px rgba(30,25,22,.08);}
    h1{margin:0 0 12px;font-size:1.5rem;color:#1e1916;}
    p{margin:0 0 14px;color:#5c534c;line-height:1.55;}
    .summary{background:#faf6f0;border-radius:10px;padding:14px 16px;margin:16px 0;font-size:.94rem;}
    .summary div{margin:4px 0;}
    .btn{display:inline-block;border:none;border-radius:999px;padding:12px 24px;font-size:1rem;font-weight:600;color:#fff;cursor:pointer;text-decoration:none;}
    .btn-confirm{background:#2f5d3a;}
    .btn-decline{background:#b84a27;}
    .btn-secondary{background:#5c534c;}
    .actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px;}
    textarea{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #e5ddd1;border-radius:10px;font-family:inherit;font-size:.94rem;margin-top:6px;}
    label{font-size:.88rem;font-weight:600;color:#1e1916;}
  </style>
</head>
<body>
  <div class="card">${bodyHtml}</div>
</body>
</html>`;
}

/**
 * GET /api/respond?action=confirm|decline&token=...
 * Shows a safe 1-click confirmation screen (prevents email link scanners from auto-triggering).
 */
export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const action = url.searchParams.get("action");
  const token = url.searchParams.get("token");

  if (!env.BOOKING_SECRET || !token || (action !== "confirm" && action !== "decline")) {
    return htmlResponse(renderPage("Lien invalide", "<h1>Lien invalide</h1><p>Ce lien de réservation est invalide ou incomplet.</p>"), 400);
  }

  const booking = await verifyBookingToken(token, env.BOOKING_SECRET);
  if (!booking) {
    return htmlResponse(renderPage("Lien expiré", "<h1>Lien expiré ou invalide</h1><p>Ce lien de réservation a expiré ou a été modifié.</p>"), 400);
  }

  const isConfirm = action === "confirm";
  const prettyDate = formatDateFr(booking.date, "fr");

  const body = `
    <h1>${isConfirm ? "Confirmer cette réservation ?" : "Refuser cette réservation ?"}</h1>
    <p>Un e-mail automatique sera envoyé à <strong>${escapeHtml(booking.name)}</strong> (${escapeHtml(booking.email)}).</p>
    <div class="summary">
      <div><strong>Réf. :</strong> #${escapeHtml(booking.id)}</div>
      <div><strong>Date :</strong> ${escapeHtml(prettyDate)} à ${escapeHtml(booking.time)}</div>
      <div><strong>Personnes :</strong> ${booking.guests}</div>
      <div><strong>Tél. :</strong> ${escapeHtml(booking.phone)}</div>
      ${booking.notes ? `<div><strong>Message :</strong> ${escapeHtml(booking.notes)}</div>` : ""}
    </div>
    <form method="POST" action="/api/respond">
      <input type="hidden" name="action" value="${escapeHtml(action)}">
      <input type="hidden" name="token" value="${escapeHtml(token)}">
      <label for="note">Note optionnelle pour le client :</label>
      <textarea id="note" name="note" rows="2" placeholder="${isConfirm ? "Ex : À très bientôt !" : "Ex : Complet ce soir, nous avons de la place demain midi."}"></textarea>
      <div class="actions">
        <button class="btn ${isConfirm ? "btn-confirm" : "btn-decline"}" type="submit">
          ${isConfirm ? "Oui, confirmer la table" : "Oui, refuser (Complet)"}
        </button>
      </div>
    </form>
  `;

  return htmlResponse(renderPage("Répondre à la réservation", body));
}

/**
 * POST /api/respond
 * Verifies signed token and sends the confirmation or decline email to the guest.
 */
export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const form = await request.formData();
    const action = String(form.get("action") || "");
    const token = String(form.get("token") || "");
    const customNote = String(form.get("note") || "").trim().slice(0, 300);

    if (!env.BOOKING_SECRET || (action !== "confirm" && action !== "decline")) {
      return htmlResponse(renderPage("Erreur", "<h1>Requête invalide</h1>"), 400);
    }

    const booking = await verifyBookingToken(token, env.BOOKING_SECRET);
    if (!booking) {
      return htmlResponse(renderPage("Lien expiré", "<h1>Lien expiré ou invalide</h1>"), 400);
    }

    const isConfirm = action === "confirm";
    const en = booking.lang === "en";
    const prettyDate = formatDateFr(booking.date, booking.lang);

    const subject = isConfirm
      ? (en ? `Table confirmed — Little Italy Carpentras (#${booking.id})` : `Réservation confirmée — Little Italy Carpentras (#${booking.id})`)
      : (en ? `Update on your reservation request — Little Italy Carpentras (#${booking.id})` : `Suite à votre demande de réservation — Little Italy Carpentras (#${booking.id})`);

    const noteBlockHtml = customNote
      ? `<p style="background:#faf6f0;padding:12px 14px;border-radius:8px;border-left:3px solid #b84a27;">${escapeHtml(customNote)}</p>`
      : "";

    const html = isConfirm
      ? (en
        ? `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1e1916;line-height:1.5;">
            <h2 style="color:#2f5d3a;">Your table is confirmed!</h2>
            <p>Hello ${escapeHtml(booking.name)}, we look forward to welcoming you at <strong>Little Italy Carpentras</strong>:</p>
            <ul>
              <li><strong>Date:</strong> ${escapeHtml(prettyDate)}</li>
              <li><strong>Time:</strong> ${escapeHtml(booking.time)}</li>
              <li><strong>Guests:</strong> ${booking.guests}</li>
            </ul>
            ${noteBlockHtml}
            <p>Address: 58 Avenue Pétrarque, 84200 Carpentras.<br>Need to modify? Call <a href="tel:+33490281862">04 90 28 18 62</a>.</p>
          </div>`
        : `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1e1916;line-height:1.5;">
            <h2 style="color:#2f5d3a;">Votre réservation est confirmée !</h2>
            <p>Bonjour ${escapeHtml(booking.name)}, nous avons le plaisir de confirmer votre table chez <strong>Little Italy Carpentras</strong> :</p>
            <ul>
              <li><strong>Date :</strong> ${escapeHtml(prettyDate)}</li>
              <li><strong>Heure :</strong> ${escapeHtml(booking.time)}</li>
              <li><strong>Personnes :</strong> ${booking.guests}</li>
            </ul>
            ${noteBlockHtml}
            <p>Adresse : 58 Avenue Pétrarque, 84200 Carpentras.<br>En cas d'imprévu, merci de nous prévenir au <a href="tel:+33490281862">04 90 28 18 62</a>.</p>
          </div>`)
      : (en
        ? `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1e1916;line-height:1.5;">
            <h2 style="color:#b84a27;">Sorry, we are fully booked</h2>
            <p>Hello ${escapeHtml(booking.name)}, unfortunately we cannot accommodate your table for ${booking.guests} on ${escapeHtml(prettyDate)} at ${escapeHtml(booking.time)}.</p>
            ${noteBlockHtml}
            <p>Please feel free to choose another date or call us at <a href="tel:+33490281862">04 90 28 18 62</a> — we would love to welcome you another time!</p>
          </div>`
        : `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1e1916;line-height:1.5;">
            <h2 style="color:#b84a27;">Nous sommes malheureusement complets</h2>
            <p>Bonjour ${escapeHtml(booking.name)}, nous ne pouvons malheureusement pas honorer votre demande pour ${booking.guests} personne(s) le ${escapeHtml(prettyDate)} à ${escapeHtml(booking.time)}.</p>
            ${noteBlockHtml}
            <p>N'hésitez pas à nous appeler au <a href="tel:+33490281862">04 90 28 18 62</a> pour convenir d'un autre créneau !</p>
          </div>`);

    const text = isConfirm
      ? (en
        ? `Your table is confirmed at Little Italy Carpentras!\nDate: ${prettyDate}\nTime: ${booking.time}\nGuests: ${booking.guests}\n${customNote ? `\nNote: ${customNote}\n` : ""}\n58 Avenue Pétrarque, 84200 Carpentras — Tel: 04 90 28 18 62`
        : `Votre réservation est confirmée chez Little Italy Carpentras !\nDate : ${prettyDate}\nHeure : ${booking.time}\nPersonnes : ${booking.guests}\n${customNote ? `\nMessage : ${customNote}\n` : ""}\n58 Avenue Pétrarque, 84200 Carpentras — Tél : 04 90 28 18 62`)
      : (en
        ? `Hello ${booking.name}, unfortunately we are fully booked for ${booking.guests} on ${prettyDate} at ${booking.time}.\n${customNote ? `\nNote: ${customNote}\n` : ""}\nPlease call 04 90 28 18 62 for another time.`
        : `Bonjour ${booking.name}, nous sommes malheureusement complets pour ${booking.guests} personne(s) le ${prettyDate} à ${booking.time}.\n${customNote ? `\nMessage : ${customNote}\n` : ""}\nN'hésitez pas à appeler le 04 90 28 18 62 pour un autre créneau.`);

    await sendEmail(env, {
      to: booking.email,
      replyTo: env.RESTAURANT_EMAIL,
      subject,
      html,
      text,
    });

    const doneHtml = `
      <h1>${isConfirm ? "Réservation confirmée ✓" : "Refus envoyé au client"}</h1>
      <p>L'e-mail a bien été envoyé à <strong>${escapeHtml(booking.name)}</strong> (${escapeHtml(booking.email)}).</p>
      <div class="summary">
        <div><strong>Réf. :</strong> #${escapeHtml(booking.id)}</div>
        <div><strong>Date :</strong> ${escapeHtml(formatDateFr(booking.date, "fr"))} à ${escapeHtml(booking.time)}</div>
        <div><strong>Personnes :</strong> ${booking.guests}</div>
      </div>
      <div class="actions">
        <a class="btn btn-secondary" href="/">Retour au site</a>
      </div>
    `;
    return htmlResponse(renderPage("Réponse envoyée", doneHtml));
  } catch (err) {
    console.error("Respond error:", err);
    return htmlResponse(renderPage("Erreur", "<h1>Erreur d'envoi</h1><p>Impossible d'envoyer l'e-mail au client. Veuillez le contacter par téléphone.</p>"), 500);
  }
}
