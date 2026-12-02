# Little Italy Carpentras — Website

Static website for **Little Italy**, Italian restaurant & pizzeria at 58 Avenue Pétrarque, 84200 Carpentras, France (`https://littleitalycarpentras.fr`).

## Highlights
- Pure static HTML5 / CSS3 / vanilla JS — zero build step, instant loads on Cloudflare Pages
- French local SEO (`lang="fr"`, Open Graph + `og:image`, `Restaurant` JSON-LD structured data, `sitemap.xml`, `robots.txt`)
- Interactive, searchable HTML menu alongside zoomable original menu pages
- Real-time Open/Closed status in `Europe/Paris` timezone with today's schedule highlighted
- Responsive gallery with accessible lightbox and optimized WebP imagery
- Cloudflare Pages `_headers` (security + immutable asset caching) and `_redirects` (301 `www` → apex)

## Deploy to Cloudflare Pages
1. In the Cloudflare dashboard, open **Workers & Pages** → your **littleitalycarpentras** Pages project (or create a new Pages project connected to this GitHub repository).
2. Configure the build settings:
   - **Production branch:** `main`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`
3. Deploy! Every push to `main` automatically publishes to `https://littleitalycarpentras.fr`.

## Local Preview
```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080`.

## Holiday / Special Announcement Banner
Edit `assets/announcement.json` and set `"enabled": true` with your French (`text_fr`) and English (`text_en`) message to display a top banner across the site. Set `"enabled": false` to hide it.

