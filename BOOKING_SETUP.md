# Native Online Reservation Setup (Cloudflare Free Plan)

This branch replaces Eatbu with a **0 €/month** native booking form powered by **Cloudflare Pages Functions** + **Cloudflare Email Service REST API**.

## How It Works
1. A guest submits `#reserver` on `littleitalycarpentras.fr`.
2. `POST /api/reserve` validates the schedule (closed Mondays, Sunday dinner only) and sends an email to your verified address (`RESTAURANT_EMAIL`) with `Reply-To` set to the guest and pre-filled **Confirmer par e-mail** / **Refuser (Complet)** quick-reply buttons (in FR or EN).
3. You simply tap **Confirmer** (or **Refuser**) in your inbox and hit Send!

## Required Cloudflare Pages Variables (3 values)
In **Cloudflare Dashboard → Workers & Pages → `littleitalycarpentras` → Settings → Variables and Secrets** (set for **Preview** to test, and **Production** before merging):

| Variable | Type | Value |
| :--- | :--- | :--- |
| `RESTAURANT_EMAIL` | Text | Your verified destination email (e.g. `averzicco@hotmail.com`) |
| `CF_ACCOUNT_ID` | Text | Your Cloudflare Account ID |
| `CF_EMAIL_API_TOKEN` | Secret | Cloudflare API token with **Account → Email Sending: Write** permission |
| `TURNSTILE_SECRET` | Secret | Your Cloudflare Turnstile Secret Key (verifies the `#reserver` widget server-side) |
| `FROM_EMAIL` *(optional)* | Text | Defaults to `reservations@littleitalycarpentras.fr` |

> **Important:** After saving variables in Cloudflare Pages, click **Deployments → `⋯` → Retry deployment** on the latest deployment so the Pages Function picks up the new variables.
