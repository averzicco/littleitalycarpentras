import {
  escapeHtml,
  formatDateFr,
  jsonResponse,
  sendEmail,
  validateSchedule,
} from "./_lib.js";

/**
 * POST /api/reserve
 * Validates booking request and emails the restaurant's verified address via
 * Cloudflare Email Service REST API, with Reply-To set to the guest and
 * pre-filled mailto: Confirm / Decline quick-reply buttons.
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

    const lang = body.lang === "en" ? "en" : body.lang === "it" ? "it" : "fr";
    const en = lang === "en";
    const it = lang === "it";

    // Silent honeypot check
    if (body.website && String(body.website).trim() !== "") {
      return jsonResponse({ ok: true });
    }

    // Optional Cloudflare Turnstile verification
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
      const expectedHostnames = new Set(
        (env.TURNSTILE_HOSTNAMES || new URL(request.url).hostname)
          .split(",")
          .map((h) => h.trim())
          .filter(Boolean)
      );
      if (
        !verifyData.success ||
        verifyData.action !== "reserve" ||
        !expectedHostnames.has(verifyData.hostname)
      ) {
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

    const missingVars = ["RESTAURANT_EMAIL", "CF_ACCOUNT_ID", "CF_EMAIL_API_TOKEN"].filter(
      (k) => !env[k] || String(env[k]).trim() === ""
    );
    if (missingVars.length > 0) {
      console.error("Missing env vars:", missingVars.join(", "));
      return jsonResponse(
        {
          ok: false,
          missing: missingVars,
          error: en
            ? `Online booking is missing config (${missingVars.join(", ")}). Please call 04 90 28 18 62.`
            : `Configuration incomplète (${missingVars.join(", ")}). Veuillez appeler le 04 90 28 18 62.`,
        },
        503
      );
    }

    const bookingId = crypto.randomUUID().slice(0, 8).toUpperCase();
    const prettyDateFr = formatDateFr(date, "fr");
    const prettyDateGuest = formatDateFr(date, lang);

    // Pre-filled mailto: quick-reply links (in the guest's language: FR / EN / IT)
    const confirmSubject = en
      ? `Table confirmed — Little Italy Carpentras (#${bookingId})`
      : it
        ? `Tavolo confermato — Little Italy Carpentras (#${bookingId})`
        : `Réservation confirmée — Little Italy Carpentras (#${bookingId})`;
    const confirmBody = en
      ? `Hello ${name},\n\nWe are pleased to confirm your table for ${guests} on ${prettyDateGuest} at ${time}.\n\nSee you soon!\nLittle Italy Carpentras\n58 Avenue Pétrarque, 84200 Carpentras\nTel: 04 90 28 18 62`
      : it
        ? `Ciao ${name},\n\nSiamo lieti di confermare il tuo tavolo per ${guests} persone il ${prettyDateGuest} alle ${time}.\n\nA presto!\nLittle Italy Carpentras\n58 Avenue Pétrarque, 84200 Carpentras\nTel: 04 90 28 18 62`
        : `Bonjour ${name},\n\nNous avons le plaisir de vous confirmer votre table pour ${guests} personne(s) le ${prettyDateGuest} à ${time}.\n\nÀ très bientôt !\nLittle Italy Carpentras\n58 Avenue Pétrarque, 84200 Carpentras\nTél : 04 90 28 18 62`;

    const declineSubject = en
      ? `Your reservation request — Little Italy Carpentras (#${bookingId})`
      : it
        ? `La tua richiesta di prenotazione — Little Italy Carpentras (#${bookingId})`
        : `Votre demande de réservation — Little Italy Carpentras (#${bookingId})`;
    const declineBody = en
      ? `Hello ${name},\n\nUnfortunately we are fully booked for ${guests} on ${prettyDateGuest} at ${time}.\n\nPlease feel free to call us at 04 90 28 18 62 for another time!\nLittle Italy Carpentras`
      : it
        ? `Ciao ${name},\n\nPurtroppo siamo al completo per ${guests} persone il ${prettyDateGuest} alle ${time}.\n\nChiamaci pure allo 04 90 28 18 62 per scegliere un altro giorno o orario!\nLittle Italy Carpentras`
        : `Bonjour ${name},\n\nNous sommes malheureusement complets pour ${guests} personne(s) le ${prettyDateGuest} à ${time}.\n\nN'hésitez pas à nous appeler au 04 90 28 18 62 pour convenir d'un autre créneau !\nLittle Italy Carpentras`;

    const confirmMailto = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(confirmSubject)}&body=${encodeURIComponent(confirmBody)}`;
    const declineMailto = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(declineSubject)}&body=${encodeURIComponent(declineBody)}`;

    const ownerHtml = `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1e1916;line-height:1.5;">
        <h2 style="margin:0 0 12px;color:#b84a27;">Nouvelle demande de réservation #${escapeHtml(bookingId)}</h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;background:#faf6f0;border-radius:8px;">
          <tr><td style="padding:8px 12px;font-weight:bold;">Date</td><td style="padding:8px 12px;">${escapeHtml(prettyDateFr)}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:bold;">Heure</td><td style="padding:8px 12px;">${escapeHtml(time)}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:bold;">Personnes</td><td style="padding:8px 12px;">${guests}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:bold;">Client</td><td style="padding:8px 12px;">${escapeHtml(name)} (${lang.toUpperCase()})</td></tr>
          <tr><td style="padding:8px 12px;font-weight:bold;">Téléphone</td><td style="padding:8px 12px;"><a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a></td></tr>
          <tr><td style="padding:8px 12px;font-weight:bold;">E-mail</td><td style="padding:8px 12px;">${escapeHtml(email)}</td></tr>
          ${notes ? `<tr><td style="padding:8px 12px;font-weight:bold;">Message</td><td style="padding:8px 12px;">${escapeHtml(notes)}</td></tr>` : ""}
        </table>
        <p style="margin:0 0 14px;">Répondez directement à cet e-mail ou utilisez un modèle pré-rempli :</p>
        <p style="margin:0 0 24px;">
          <a href="${confirmMailto}" style="display:inline-block;background:#2f5d3a;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:999px;font-weight:bold;margin-right:10px;">Confirmer par e-mail</a>
          <a href="${declineMailto}" style="display:inline-block;background:#b84a27;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:999px;font-weight:bold;">Refuser (Complet)</a>
        </p>
        <p style="font-size:12px;color:#5c534c;">Little Italy Carpentras — Réservation en ligne (Reply-To : ${escapeHtml(email)})</p>
      </div>
    `;

    const ownerText = [
      `Nouvelle demande de réservation #${bookingId}`,
      `Date : ${prettyDateFr}`,
      `Heure : ${time}`,
      `Personnes : ${guests}`,
      `Client : ${name} (${lang.toUpperCase()})`,
      `Téléphone : ${phone}`,
      `E-mail : ${email}`,
      notes ? `Message : ${notes}` : null,
      "",
      `Répondez simplement à cet e-mail pour confirmer ou refuser au client.`,
    ].filter(Boolean).join("\n");

    await sendEmail(env, {
      to: env.RESTAURANT_EMAIL,
      replyTo: email,
      subject: `[Réservation #${bookingId}] ${guests} pers. — ${date} à ${time} (${name})`,
      html: ownerHtml,
      text: ownerText,
    });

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
