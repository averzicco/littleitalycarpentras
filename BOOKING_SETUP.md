# Native Online Reservation Setup (Option 1A)

This branch replaces Eatbu with a **0 €/month** native booking system powered by **Cloudflare Pages Functions**:

- `POST /api/reserve` — Validates schedule (closed Mondays, Sunday dinner only), sends the restaurant an email with **1-click Confirmer / Refuser** buttons, and emails a receipt to the guest.
- `GET/POST /api/respond` — Verifies the HMAC-SHA256 signed token and sends an automatic confirmation or polite decline email to the guest (in FR or EN).

## Required Cloudflare Pages Environment Variables
In **Cloudflare Dashboard → Workers & Pages → `littleitalycarpentras` → Settings → Variables and Secrets** (add for both **Production** and **Preview** if testing on the preview branch):

| Variable | Type | Example / Description |
| :--- | :--- | :--- |
| `RESTAURANT_EMAIL` | Text | Your restaurant inbox that receives booking requests |
| `FROM_EMAIL` | Text | `reservations@littleitalycarpentras.fr` |
| `BOOKING_SECRET` | Secret | Random 32+ char string (e.g. `openssl rand -hex 32`) used to sign Confirm/Decline links |
| `SITE_URL` | Text *(optional)* | `https://littleitalycarpentras.fr` (defaults to current request origin) |

## Email Delivery (Choose One — Both Have Free Tiers)

> **Note:** Cloudflare Pages does not support `send_email` bindings in `wrangler.jsonc` (that binding is Workers-only). On Pages Functions, use either **Cloudflare Email Service REST API** or **Resend** below.

### Option A: Cloudflare Email Service REST API
1. Onboard `littleitalycarpentras.fr` under **Compute & AI → Email Service → Email Sending**.
2. Create an API token with **Account → Email Sending: Write** permission.
3. Add two secrets/variables in **Pages → Settings → Variables and Secrets**:
   - `CF_ACCOUNT_ID` *(Text)* — your Cloudflare Account ID
   - `CF_EMAIL_API_TOKEN` *(Secret)* — your Email Sending API token

### Option B: Resend API (Free tier: 3,000 emails/month)
1. Verify `littleitalycarpentras.fr` in [Resend](https://resend.com) and create an API key.
2. Add `RESEND_API_KEY` as a **Secret** in **Pages → Settings → Variables and Secrets**.

## Optional: Cloudflare Turnstile Anti-Bot
If you want Turnstile verification on top of the built-in honeypot:
1. Create a free Turnstile widget for `littleitalycarpentras.fr` in Cloudflare Dashboard.
2. Add `TURNSTILE_SECRET` as a **Secret** in Cloudflare Pages Settings.
