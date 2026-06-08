# Content guide — how to add and update artwork

This guide is written for non-developers. You don't need to touch any code — just copy files, edit plain text, and redeploy.

---

## How to add a new artwork

### 1. Create the artwork file

Go to `src/content/artworks/` and create a new file. Name it with the piece's slug (lowercase, hyphens, no spaces), e.g. `atlantic-puffin.md`.

Copy this template and fill it in:

```markdown
---
title: "Atlantic Puffin"
category: sculpture
images:
  - /images/atlantic-puffin/main.jpg
  - /images/atlantic-puffin/detail.jpg
price: "From £520"
availability: made-to-order
materials: "Forged & welded mild steel, rust patina"
dimensions: "42 cm × 18 cm × 30 cm"
weight: "2.8 kg"
year: 2025
featured: false
order: 10
---

Write the story of the piece here. A paragraph or two about how it came about, what makes it interesting, and what a buyer should know. This text is what sells handmade work — make it human.
```

**Field notes:**

| Field | What to put |
|---|---|
| `title` | The piece's name |
| `category` | One of: `sculpture` / `outdoor` / `painting` |
| `images` | Paths to photos (see step 2). First image is the hero. |
| `price` | Display text only — e.g. `"From £450"`, `"£380"`, or leave it out for "Price on request" |
| `availability` | `made-to-order` (default — can always be ordered), `for-sale` (a specific original available now), `sold` (a one-off original that's gone — keep it as portfolio) |
| `materials` | What it's made from |
| `dimensions` | e.g. `"72 cm × 38 cm × 22 cm"` |
| `weight` | Optional — useful for shipping context |
| `year` | Optional |
| `featured` | `true` to show on the home page, `false` otherwise |
| `order` | Lower numbers appear first. Use 1–99. |

> **Since almost all work is made to order**, you almost never need to set `availability: sold`. Even if you've made and delivered this exact piece, a new buyer can order their own version. Only use `sold` for a genuine one-off original that can't be replicated (e.g. a specific painting).

---

### 2. Add the photos

Create a folder under `public/images/` named after the piece, e.g. `public/images/atlantic-puffin/`.
Drop your photos in. Recommended: JPEG, at least 1200px wide, under 500 KB each (use [Squoosh](https://squoosh.app) to compress).

Reference them in the artwork file:
```
images:
  - /images/atlantic-puffin/main.jpg
  - /images/atlantic-puffin/detail.jpg
```

---

### 3. Save and redeploy

- **On Netlify:** commit and push to GitHub. Netlify re-builds automatically in about 60 seconds.
- **On GitHub Pages:** same — push to `main`, the GitHub Action deploys automatically.

The live site will show the new piece once the build completes.

---

## How to update an existing piece

Open its `.md` file in `src/content/artworks/`, change whatever you need, save, push. Done.

---

## How to add a testimonial

Open `src/content/testimonials/testimonials.json` and add an entry:

```json
{
  "quote": "Absolutely stunning — better than the photos. Arrived beautifully packed.",
  "name": "Helen B.",
  "location": "Edinburgh, UK"
}
```

---

## How to update contact details and site name

Open `src/config/site.config.ts`. Every field has a comment. Edit the values between the quotes and redeploy.

The important ones:
- `name` / `shortName` — what shows in the nav and browser tab
- `email` — where all enquiry emails go (appears everywhere)
- `phone` — leave as `''` to hide
- `instagram` / `facebook` — full URLs, or `''` to hide
- `tagline` — the hero headline
- `url` — your actual domain (used for SEO/sitemap)

---

## What "redeploy" means

The live site is a set of static HTML files. To update it you rebuild those files and upload them. On Netlify or GitHub Pages this is automatic: push your changes to GitHub, the build runs (takes about 60–90 seconds), and the live site updates. You don't need to do anything manually once it's set up.
