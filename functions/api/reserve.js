import {
  escapeHtml,
  formatDateFr,
  jsonResponse,
  sendEmail,
  signBookingToken,
  validateSchedule,
} from "./_lib.js";

/**
 * POST /api/reserve
 * Accepts a booking request, validates schedule & optional Turnstile,
 * emails the restaurant with signed 1-click Confirm/Decline links,
 * and sends a receipt email to the guest.
 */
export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    let body;
    try {
      body = await request.json();
    } catch (_) {
      return jsonResponse({ ok: false, error: "Requête JSON invalide." }, 400);
    }

    const lang = body.lang === "en" ? "en" : "fr";
    const en = lang === "en";

    // Silent honeypot check
    if (body.website && String(body.website).trim() !== "") {
      return jsonResponse({ ok: true });
    }

    // Optional Cloudflare Turnstile verification (active when TURNSTILE_SECRET is configured)
    if (env.TURNSTILE_SECRET) {
      const token = body.turnstileToken;
      if (typeof token !== "string" || token.length === 0 || token.length > 2048) {
        return jsonResponse(
          { ok: false, error: en ? "Anti-bot check failed. Please retry." : "Vérification anti-robot échouée. Veuillez réessayer." },
          403
        );
      }

      const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        signal: AbortSignal.timeout(10_000),
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET,
          response: token,
          remoteip: request.headers.get("CF-Connecting-IP") || "",
        }),
      });

      if (!verifyRes.ok) {
        return jsonResponse(
          { ok: false, error: en ? "Verification service unavailable." : "Service de vérification indisponible." },
          503
        );
      }

      const verifyData = await verifyRes.json();
      if (!verifyData.success) {
        return jsonResponse(
          { ok: false, error: en ? "Anti-bot check failed. Please retry." : "Vérification anti-robot échouée. Veuillez réessayer." },
          403
        );
      }
    }

    // Sanitize & validate fields
    const name = String(body.name || "").trim().slice(0, 100);
    const email = String(body.email || "").trim().toLowerCase().slice(0, 160);
    const phone = String(body.phone || "").trim().slice(0, 30);
    const date = String(body.date || "").trim();
    const time = String(body.time || "").trim();
    const guests = parseInt(body.guests, 10);
    const notes = String(body.notes || "").trim().slice(0, 400);

    if (name.length < 2) {
      return jsonResponse({ ok: false, error: en ? "Please enter your name." : "Veuillez indiquer votre nom." }, 400);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ ok: false, error: en ? "Please enter a valid email address." : "Veuillez indiquer une adresse e-mail valide." }, 400);
    }
    if (phone.replace(/\D/g, "").length < 8) {
      return jsonResponse({ ok: false, error: en ? "Please enter a valid phone number." : "Veuillez indiquer un numéro de téléphone valide." }, 400);
    }
    if (!Number.isInteger(guests) || guests < 1 || guests > 8) {
      return jsonResponse(
        {
          ok: false,
          error: en
            ? "Online requests are for 1 to 8 guests. For larger groups, please call 04 90 28 18 62."
            : "Les demandes en ligne sont pour 1 à 8 personnes. Pour les groupes, appelez le 04 90 28 18 62.",
        },
        400
      );
    }

    const scheduleErr = validateSchedule(date, time, lang);
    if (scheduleErr) {
      return jsonResponse({ ok: false, error: scheduleErr }, 400);
    }

    if (!env.BOOKING_SECRET || !env.RESTAURANT_EMAIL) {
      return jsonResponse(
        {
          ok: false,
          error: en
            ? "Online booking is not configured yet. Please call 04 90 28 18 62 to book."
            : "La réservation en ligne n'est pas encore configurée. Veuillez appeler le 04 90 28 18 62.",
        },
        503
      );
    }

    const bookingId = crypto.randomUUID().slice(0, 8).toUpperCase();
    const payload = {
      id: bookingId,
      name,
      email,
      phone,
      date,
      time,
      guests,
      notes,
      lang,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
    };

    const token = await signBookingToken(payload, env.BOOKING_SECRET);
    const origin = env.SITE_URL || new URL(request.url).origin;
    const confirmUrl = `${origin}/api/respond?action=confirm&token=${encodeURIComponent(token)}`;
    const declineUrl = `${origin}/api/respond?action=decline&token=${encodeURIComponent(token)}`;

    const prettyDateFr = formatDateFr(date, "fr");
    const prettyDateGuest = formatDateFr(date, lang);

    // 1. Email to the restaurant owner with 1-click Confirm / Decline buttons
    const ownerHtml = `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1e1916;line-height:1.5;">
        <h2 style="margin:0 0 12px;color:#b84a27;">Nouvelle demande de réservation #${escapeHtml(bookingId)}</h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;background:#faf6f0;border-radius:8px;">
          <tr><td style="padding:8px 12px;font-weight:bold;">Date</td><td style="padding:8px 12px;">${escapeHtml(prettyDateFr)}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:bold;">Heure</td><td style="padding:8px 12px;">${escapeHtml(time)}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:bold;">Personnes</td><td style="padding:8px 12px;">${guests}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:bold;">Client</td><td style="padding:8px 12px;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:bold;">Téléphone</td><td style="padding:8px 12px;"><a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a></td></tr>
          <tr><td style="padding:8px 12px;font-weight:bold;">E-mail</td><td style="padding:8px 12px;">${escapeHtml(email)}</td></tr>
          ${notes ? `<tr><td style="padding:8px 12px;font-weight:bold;">Message</td><td style="padding:8px 12px;">${escapeHtml(notes)}</td></tr>` : ""}
        </table>
        <p style="margin:0 0 16px;">Cliquez sur un bouton ci-dessous pour répondre automatiquement au client :</p>
        <p style="margin:0 0 24px;">
          <a href="${confirmUrl}" style="display:inline-block;background:#2f5d3a;color:#ffffff;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:bold;margin-right:10px;">Confirmer la table</a>
          <a href="${declineUrl}" style="display:inline-block;background:#b84a27;color:#ffffff;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:bold;">Refuser (Complet)</a>
        </p>
        <p style="font-size:12px;color:#5c534c;">Little Italy Carpentras — Réservation en ligne</p>
      </div>
    `;

    const ownerText = [
      `Nouvelle demande de réservation #${bookingId}`,
      `Date : ${prettyDateFr}`,
      `Heure : ${time}`,
      `Personnes : ${guests}`,
      `Client : ${name}`,
      `Téléphone : ${phone}`,
      `E-mail : ${email}`,
      notes ? `Message : ${notes}` : null,
      "",
      `Confirmer : ${confirmUrl}`,
      `Refuser : ${declineUrl}`,
    ].filter(Boolean).join("\n");

    await sendEmail(env, {
      to: env.RESTAURANT_EMAIL,
      replyTo: email,
      subject: `[Réservation #${bookingId}] ${guests} pers. — ${date} à ${time} (${name})`,
      html: ownerHtml,
      text: ownerText,
    });

    // 2. Receipt email to the guest
    const guestSubject = en
      ? `Reservation request received — Little Italy Carpentras (#${bookingId})`
      : `Demande de réservation reçue — Little Italy Carpentras (#${bookingId})`;

    const guestHtml = en
      ? `
        <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1e1916;line-height:1.5;">
          <h2 style="color:#b84a27;">Thank you, ${escapeHtml(name)}!</h2>
          <p>We have received your reservation request at <strong>Little Italy Carpentras</strong>:</p>
          <ul>
            <li><strong>Date:</strong> ${escapeHtml(prettyDateGuest)}</li>
            <li><strong>Time:</strong> ${escapeHtml(time)}</li>
            <li><strong>Guests:</strong> ${guests}</li>
          </ul>
          <p><strong>Please note:</strong> your table is not confirmed yet. You will receive a confirmation email shortly.</p>
          <p>Need to change or cancel? Call us at <a href="tel:+33490281862">04 90 28 18 62</a>.</p>
          <p style="font-size:13px;color:#5c534c;">Little Italy — 58 Avenue Pétrarque, 84200 Carpentras</p>
        </div>
      `
      : `
        <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1e1916;line-height:1.5;">
          <h2 style="color:#b84a27;">Merci ${escapeHtml(name)} !</h2>
          <p>Nous avons bien reçu votre demande de réservation chez <strong>Little Italy Carpentras</strong> :</p>
          <ul>
            <li><strong>Date :</strong> ${escapeHtml(prettyDateGuest)}</li>
            <li><strong>Heure :</strong> ${escapeHtml(time)}</li>
            <li><strong>Personnes :</strong> ${guests}</li>
          </ul>
          <p><strong>À noter :</strong> votre table sera définitivement réservée dès réception de notre e-mail de confirmation.</p>
          <p>Besoin de modifier ou d'annuler ? Appelez-nous au <a href="tel:+33490281862">04 90 28 18 62</a>.</p>
          <p style="font-size:13px;color:#5c534c;">Little Italy — 58 Avenue Pétrarque, 84200 Carpentras</p>
        </div>
      `;

    const guestText = en
      ? `Thank you ${name}!\nWe received your reservation request at Little Italy Carpentras:\nDate: ${prettyDateGuest}\nTime: ${time}\nGuests: ${guests}\n\nYour table will be confirmed by email shortly.\nPhone: 04 90 28 18 62\n58 Avenue Pétrarque, 84200 Carpentras`
      : `Merci ${name} !\nNous avons bien reçu votre demande de réservation chez Little Italy Carpentras :\nDate : ${prettyDateGuest}\nHeure : ${time}\nPersonnes : ${guests}\n\nVous recevrez un e-mail de confirmation très prochainement.\nTél : 04 90 28 18 62\n58 Avenue Pétrarque, 84200 Carpentras`;

    // Send guest receipt (non-fatal if guest email fails, since restaurant already received it)
    try {
      await sendEmail(env, {
        to: email,
        replyTo: env.RESTAURANT_EMAIL,
        subject: guestSubject,
        html: guestHtml,
        text: guestText,
      });
    } catch (err) {
      console.error("Guest receipt email failed:", err);
    }

    return jsonResponse({ ok: true, id: bookingId });
  } catch (err) {
    console.error("Reserve error:", err);
    return jsonResponse(
      {
        ok: false,
        error: "Une erreur est survenue. Merci de nous appeler au 04 90 28 18 62.",
      },
      500
    );
  }
}
