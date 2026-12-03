# TenoVoid — Unity Asset Store Publisher Website

Standalone Next.js + Tailwind CSS + Three.js website for **TenoVoid** (`TenoVoid AS Publisher`), styled to match `exzur-portfolio` and ready for deployment on **Vercel** (as well as Cloudflare Pages or GitHub Pages).

## Pages & Features Included for Unity Asset Store Compliance
- **Home (`/`):** Hero showcase, filterable Asset Catalog (`All`, `Weapons`, `Tools`, `Mining & Props` + `All / Free / Paid`), 7-Tier RPG Material Matrix, Unity Integration Guide, and Developer Support.
- **Dedicated Pack Detail Pages (`/packs/[id]`):** Static-generated pages for `/packs/weapon-pack`, `/packs/axe-pack`, `/packs/pickaxe-pack`, and `/packs/ore-vein-pack` featuring:
  - Toggle between **Interactive 3D Viewer** (all **84 live `.glb` models** in `/public/models/`) and **Screenshot Gallery Carousel** (ready for PNG renders in `/public/images/`)
  - Unity Technical Specifications table, Render Pipelines, Formats, Buy on Unity Asset Store button, and Version History accordion
- **Unity Documentation & Searchable FAQ (`/docs`):** Built-in RP, URP, and HDRP setup guides, prefab/pivot conventions, Tier 7 Aetherium idle animations, and searchable FAQ—ready to link straight from Unity package `README.txt` files.
- **Developer Support & Contact (`/support`):** Official support email (`gu697thk@gmail.com`), response SLA, and a static-friendly support ticket form supporting optional **Formspree / Web3Forms** (`NEXT_PUBLIC_FORM_ENDPOINT`) with automatic Gmail, `mailto:`, and Copy Ticket fallback.
- **Legal Pages (`/licensing`, `/privacy`):** Unity Asset Store Standard EULA overview and Privacy Policy.

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

---

## Deploying to Vercel (Separate Project from `exzur-portfolio`)

1. Push `/home/techtalscroll/Projects/tenovoid-assets` to its own GitHub repository (e.g., `tenovoid-assets`).
2. Import that repository as a **new Vercel project** (`vercel.json` is pre-configured for Next.js).
3. *(Optional)* Configure environment variables in Vercel Project Settings (see `.env.example`):
   - `NEXT_PUBLIC_SUPPORT_EMAIL` (defaults to `gu697thk@gmail.com`)
   - `NEXT_PUBLIC_FORM_ENDPOINT` (optional Formspree/Web3Forms endpoint)
   - `NEXT_PUBLIC_UNITY_PUBLISHER_URL` (your live Unity Asset Store publisher profile URL)
4. Paste your live Vercel URL (e.g., `https://tenovoid-assets.vercel.app`) into **Unity Publisher Portal → Profile → Website**.

---

## Updating Packs, Screenshots & Store Links

- **Catalog & Store URLs:** Edit `src/data/store.ts` to add packs, update `priceLabel`, paste each pack's `assetStoreUrl`, and switch `status` to `"Published"`.
- **Screenshots & Logo:** Drop images into `public/images/` and reference them in `gallery[].src` inside `src/data/store.ts`.
- **3D Models:** Drop new `.glb` files into `public/models/` and link them in `modelShowcase.groups`.
