/**
 * Shared helpers for Little Italy Carpentras native reservation Pages Functions.
 */

export const LUNCH_SLOTS = ["12:00", "12:30", "13:00", "13:30"];
export const DINNER_SLOTS = ["18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"];

export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export function htmlResponse(html, status = 200) {
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

/**
 * Returns today's YYYY-MM-DD in Europe/Paris timezone.
 */
export function getParisToday() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return `${map.year}-${map.month}-${map.day}`;
}

/**
 * Validate date (YYYY-MM-DD) and time slot against Little Italy's schedule:
 * - Monday: Closed
 * - Tue–Sat: Lunch (12:00–13:30) + Dinner (18:30–21:30)
 * - Sunday: Dinner only (18:30–21:30)
 */
export function validateSchedule(dateStr, timeStr, lang = "fr") {
  const en = lang === "en";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return en ? "Invalid date format." : "Format de date invalide.";
  }

  const today = getParisToday();
  if (dateStr < today) {
    return en ? "Please choose today or a future date." : "Veuillez choisir une date à partir d'aujourd'hui.";
  }

  // Max 60 days ahead
  const [y, m, d] = dateStr.split("-").map(Number);
  const targetUtc = Date.UTC(y, m - 1, d);
  const [ty, tm, td] = today.split("-").map(Number);
  const todayUtc = Date.UTC(ty, tm - 1, td);
  if ((targetUtc - todayUtc) / 86_400_000 > 60) {
    return en
      ? "Online reservations are open up to 60 days in advance."
      : "Les réservations en ligne sont ouvertes jusqu'à 60 jours à l'avance.";
  }

  const dayOfWeek = new Date(targetUtc).getUTCDay(); // 0=Sun, 1=Mon, ...
  if (dayOfWeek === 1) {
    return en
      ? "The restaurant is closed on Mondays."
      : "Le restaurant est fermé le lundi.";
  }

  const allowedSlots = dayOfWeek === 0 ? DINNER_SLOTS : [...LUNCH_SLOTS, ...DINNER_SLOTS];
  if (!allowedSlots.includes(timeStr)) {
    return dayOfWeek === 0
      ? (en ? "On Sundays we are only open for dinner (6:30 PM – 9:30 PM)." : "Le dimanche, nous sommes ouverts uniquement le soir (18h30 – 21h30).")
      : (en ? "Please choose a valid service time." : "Veuillez choisir un créneau horaire valide.");
  }

  return null;
}

export function formatDateFr(dateStr, lang = "fr") {
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/* Base64url helpers */
function toBase64Url(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str) {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function importHmacKey(secret) {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

/**
 * Sign a booking payload into a compact stateless token (payload.sig).
 */
export async function signBookingToken(payload, secret) {
  const payloadBytes = new TextEncoder().encode(JSON.stringify(payload));
  const payloadB64 = toBase64Url(payloadBytes);
  const key = await importHmacKey(secret);
  const sigBuf = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payloadB64));
  const sigB64 = toBase64Url(new Uint8Array(sigBuf));
  return `${payloadB64}.${sigB64}`;
}

/**
 * Verify a signed booking token using Web Crypto constant-time HMAC verification.
 * Returns decoded payload object or null if invalid/expired.
 */
export async function verifyBookingToken(token, secret) {
  if (typeof token !== "string" || !token.includes(".")) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;

  try {
    const key = await importHmacKey(secret);
    const actualBytes = fromBase64Url(sigB64);
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      actualBytes,
      new TextEncoder().encode(payloadB64)
    );
    if (!valid) return null;

    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(payloadB64)));
    if (!payload || typeof payload.exp !== "number" || Date.now() > payload.exp) {
      return null;
    }
    return payload;
  } catch (_) {
    return null;
  }
}

/**
 * Send transactional email via:
 * 1. Cloudflare Email Service binding (env.EMAIL — Workers / Workers Static Assets)
 * 2. Cloudflare Email Service REST API (env.CF_ACCOUNT_ID + env.CF_EMAIL_API_TOKEN — Pages Functions)
 * 3. Resend REST API (env.RESEND_API_KEY)
 */
export async function sendEmail(env, { to, subject, html, text, replyTo }) {
  const fromEmail = env.FROM_EMAIL || "reservations@littleitalycarpentras.fr";
  const fromName = env.FROM_NAME || "Little Italy Carpentras";

  // 1. Cloudflare Email Service binding
  if (env.EMAIL && typeof env.EMAIL.send === "function") {
    const msg = {
      to,
      from: { email: fromEmail, name: fromName },
      subject,
      html,
      text,
    };
    if (replyTo) msg.replyTo = replyTo;
    await env.EMAIL.send(msg);
    return;
  }

  // 2. Cloudflare Email Service REST API (works on Cloudflare Pages Functions)
  if (env.CF_ACCOUNT_ID && env.CF_EMAIL_API_TOKEN) {
    const body = {
      to: Array.isArray(to) ? to : [to],
      from: { address: fromEmail, name: fromName },
      subject,
      html,
      text,
    };
    if (replyTo) body.reply_to = replyTo;

    const res = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/email/sending/send`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.CF_EMAIL_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        signal: AbortSignal.timeout(10_000),
        body: JSON.stringify(body),
      }
    );

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      throw new Error(`Cloudflare Email API error ${res.status}: ${errBody.slice(0, 200)}`);
    }
    return;
  }

  // 3. Resend API
  if (env.RESEND_API_KEY) {
    const body = {
      from: `${fromName} <${fromEmail}>`,
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
      text,
    };
    if (replyTo) body.reply_to = replyTo;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      throw new Error(`Resend error ${res.status}: ${errBody.slice(0, 200)}`);
    }
    return;
  }

  throw new Error("No email transport configured (set CF_ACCOUNT_ID + CF_EMAIL_API_TOKEN, RESEND_API_KEY, or EMAIL binding).");
}
