/**
 * Shared helpers for Little Italy Carpentras native reservation Pages Function.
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

/**
 * Send transactional email via Cloudflare Email Service REST API
 * (works on Cloudflare Free plan when sending to a verified destination address).
 */
export async function sendEmail(env, { to, subject, html, text, replyTo }) {
  const fromEmail = env.FROM_EMAIL || "reservations@littleitalycarpentras.fr";
  const fromName = env.FROM_NAME || "Little Italy Carpentras";

  if (!env.CF_ACCOUNT_ID || !env.CF_EMAIL_API_TOKEN) {
    throw new Error("Missing CF_ACCOUNT_ID or CF_EMAIL_API_TOKEN.");
  }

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
}
