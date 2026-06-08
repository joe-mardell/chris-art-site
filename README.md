# Forge & Tide — Artist Portfolio Site

A static showcase website for Chris — hand-forged metal sculptures, garden art, and paintings.
Built with Astro + Tailwind CSS. Zero backend, zero maintenance once deployed.

## Studio name options

Pick one and set it in `src/config/site.config.ts`:

- **"Chris [Surname] — Metal & Paint"** — straightforward, name-led
- **"Forge & Tide"** — concept name; Steel City craft meets coastal life
- **"Steel City Studio"** — leans into Sheffield heritage

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build → dist/
npm run preview    # preview the built site locally
```

---

## Deploy to Netlify (recommended)

1. Push this folder to a GitHub repository.
2. Go to [netlify.com](https://netlify.com) → **Add new site → Import an existing project**.
3. Connect your GitHub repo. Build settings are auto-detected from `netlify.toml`.
4. Click **Deploy**. Done.

Custom domain: Netlify → Site settings → Domain management → Add custom domain.

---

## Deploy to GitHub Pages

1. Push to a GitHub repository.
2. Repo **Settings → Pages → Source → GitHub Actions**.
3. The workflow at `.github/workflows/deploy.yml` runs automatically on push to `main`.
4. Site will be live at `https://[your-username].github.io/[repo-name]/`.

> If your site lives at a sub-path, add `base: '/repo-name/'` to `astro.config.mjs`.

---

## Set contact details

Open `src/config/site.config.ts` and fill in:

```ts
email: 'chris@yourdomain.com',
phone: '+33 6 00 00 00 00',   // leave blank '' to hide
instagram: 'https://instagram.com/yourhandle',
facebook:  'https://facebook.com/yourpage',
```

Also update `name`, `shortName`, `tagline`, `bioIntro`, `bioBody`, `bioClosing`, and `url`.

Save → git push → redeploy (automatic on Netlify/GitHub Pages).

---

## Add / update artwork

See [CONTENT-GUIDE.md](./CONTENT-GUIDE.md) for plain-English step-by-step instructions.

---

## Project structure

```
src/
  config/site.config.ts   ← OWNER: name, email, bio, socials, tagline
  content/artworks/       ← one .md file per piece + photos
  content/testimonials/   ← testimonials.json
  pages/                  ← all routes
  components/             ← Nav, Footer, ArtworkCard, etc.
  layouts/BaseLayout.astro
  styles/global.css
public/
  images/                 ← artwork photos
  favicon.svg
  robots.txt
```
