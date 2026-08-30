# Imraj & Khusbo — Royal Indian Wedding Invitation 2027

A luxurious, cinematic, animated **Royal Indian Wedding Invitation** website built with pure **HTML + CSS + JavaScript** — no frameworks, no build step, no backend required.

Built with love for the wedding of **Imraj Molla** & **Khusbo**.

---

## ✨ Features

- 🎴 **Interactive envelope opening** with a realistic wax seal that cracks open
- 🌸 Floating gold particles, flower petals, and royal glow effects
- 🪔 Royal Indian visual theme (maroon, deep red, antique gold, ivory, cream)
- 🕯️ Hero section with names inside a royal gold arch + mandala ornaments
- ⏳ Live countdown to the wedding date
- 💑 "Our Story" section with elegant typography
- 📅 Wedding events timeline (ceremony + reception)
- 🖼️ Masonry photo gallery with fullscreen lightbox (keyboard + swipe)
- 📍 Venue section with optional Google Maps link
- 💌 RSVP with optional WhatsApp integration
- 🔗 Share button (Web Share API + copy-link fallback)
- 🎵 Floating music control (play / pause / mute)
- 📱 Fully responsive (360px → 1440px+)
- ♿ Accessible: semantic HTML, keyboard nav, ARIA labels, reduced-motion support

---

## 🚀 Run Locally

Because this is a **pure static website**, you can run it in several ways:

### Option A — open directly
Just double-click `index.html`. (Some browsers restrict audio autoplay on `file://` — use Option B for the full experience.)

### Option B — local static server (recommended)

With **Python** (already installed on most systems):

```bash
cd imraj-khusbo-wedding
python3 -m http.server 8080
# Open http://localhost:8080
```

With **Node** / **npx**:

```bash
cd imraj-khusbo-wedding
npx serve .
```

With **VS Code**: install the "Live Server" extension and click "Go Live".

With **bun**:

```bash
cd imraj-khusbo-wedding
bun install -g serve
serve .
```

---

## ⚙️ Personalization Guide

All editable information lives in **two places**:

1. The `weddingConfig` object at the top of `script.js`
2. The HTML content in `index.html` (for text shown directly in the page)

### 1. Change bride / groom names

In `script.js`:
```javascript
const weddingConfig = {
  groomName: "Imraj Molla",
  brideName: "Khusbo",
  ...
};
```

In `index.html`, search for `Imraj Molla` and `Khusbo` and replace every occurrence (hero, envelope, footer, story).

### 2. Change the wedding date

In `script.js`:
```javascript
// CHANGE THIS TO THE REAL WEDDING DATE
weddingDate: "2027-12-12T20:00:00",
```
Use ISO 8601 format: `YYYY-MM-DDTHH:MM:SS`.

Also update the dates in the **Wedding Events** section of `index.html`:
```html
<p class="event-date"><time datetime="2027-12-12T20:00">12 December 2027</time></p>
<p class="event-time">8:00 PM onwards</p>
```

### 3. Replace photos

1. Put your photos in `assets/images/`
2. Use WebP (preferred) or JPG. Keep file sizes reasonable (< ~300 KB each).
3. Update the `galleryImages` array in `script.js`:
```javascript
const galleryImages = [
  { src: 'assets/images/your-photo.webp', alt: 'Description of photo', span: 'wide' },
  ...
];
```
The `span` value can be `''` (default 1×1), `'tall'` (2 rows), or `'wide'` (2 columns).

### 4. Replace music

1. Obtain **royalty-free / properly licensed** wedding music
   (e.g. from Pixabay Music, Free Music Archive, or a track you own the rights to).
2. Replace `assets/audio/wedding.mp3` with your file.
3. Keep the filename `wedding.mp3`, **or** update `weddingConfig.musicFile` in `script.js`:
```javascript
musicFile: "assets/audio/wedding.mp3"
```

> The placeholder `wedding.mp3` shipped here is a short generated ambient tone,
> **not** real wedding music. Replace it before going live.

### 5. Add Google Maps link

In `script.js`:
```javascript
googleMapsUrl: "https://maps.google.com/?q=YOUR+VENUE+HERE",
```
When left empty (`""`), the **View Location** button is gracefully disabled and
shows "Google Maps link coming soon."

### 6. Add WhatsApp RSVP

In `script.js`:
```javascript
rsvpWhatsApp: "+919876543210",
```
Use international format (country code + number). When left empty (`""`),
the RSVP buttons show a friendly "RSVP coming soon" message instead of opening WhatsApp.

### 7. Edit the story text

Open `index.html` and find the `<!-- ===== OUR STORY ===== -->` section. Edit
the `<p>` paragraphs inside `.story-text` to taste.

### 8. Edit wedding events

Open `index.html` and find the `<!-- ===== WEDDING EVENTS ===== -->` section.
Each event is an `.event-card` — duplicate, remove, or edit as needed.

---

## 🌐 Deploy to Vercel

1. Create a free account at [vercel.com](https://vercel.com) if you don't have one.
2. Click **Add New → Project**.
3. Import your Git repository (or use the Vercel CLI below).
4. **Framework Preset:** Other (or "No framework").
5. **Build Command:** leave empty.
6. **Output Directory:** leave as `.` (root).
7. Click **Deploy**.

### Deploy with Vercel CLI

```bash
npm i -g vercel
cd imraj-khusbo-wedding
vercel
```
Follow the prompts. Then promote to production:
```bash
vercel --prod
```

The included `vercel.json` configures the site as a static deployment.

---

## 🌐 Deploy to Netlify

1. Go to [app.netlify.com](https://app.netlify.com).
2. **Add new site → Deploy manually** (drag the folder), **or** connect your Git repo.
3. **Build command:** leave empty.
4. **Publish directory:** `.` (root).

---

## 🌐 Deploy to GitHub Pages

1. Push the project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Source: **Deploy from a branch**.
4. Branch: `main`, folder: `/root`.
5. Save. Your site will appear at `https://<username>.github.io/<repo>/`.

The included `.nojekyll` file ensures GitHub Pages serves the files as-is.

---

## 📁 Project Structure

```
imraj-khusbo-wedding/
│
├── index.html              ← main HTML (root)
├── style.css               ← all styles
├── script.js               ← all interactivity + weddingConfig
├── README.md               ← this file
├── vercel.json             ← Vercel static config
├── .nojekyll               ← GitHub Pages compatibility
│
├── assets/
│   ├── images/             ← wedding photos (WebP + JPG)
│   │   ├── royal-wedding-01.webp
│   │   ├── royal-wedding-02.webp
│   │   ├── royal-wedding-03.webp
│   │   ├── indian-wedding-04.webp
│   │   ├── wedding-decoration-01.webp
│   │   ├── wedding-couple-demo.webp
│   │   ├── wedding-mehndi.webp
│   │   ├── wedding-rings.webp
│   │   └── *.jpg (JPEG fallbacks)
│   │
│   ├── audio/
│   │   ├── wedding.mp3     ← PLACEHOLDER music (replace before going live)
│   │   └── README.txt
│   │
│   └── icons/
│       └── favicon.svg      ← gold "IK" wax seal favicon
│
└── screenshots/            ← preview screenshots
```

---

## 🖼️ Image Assets

All gallery images in this project are **AI-generated demo assets** created
specifically for this invitation. You are free to replace them with your own
real wedding photos at any time.

No copyrighted or third-party assets are bundled.

---

## ♿ Accessibility

- Semantic HTML5 (`<main>`, `<header>`, `<nav>`, `<section>`, `<footer>`)
- Keyboard navigation for gallery, lightbox, menu, and seal
- ARIA labels on interactive controls
- Focus-visible outlines
- `prefers-reduced-motion` respected — animations are disabled for users who prefer reduced motion
- Sufficient color contrast on text

---

## 🎨 Color Palette

| Token            | Hex        | Use                          |
|------------------|------------|------------------------------|
| `--maroon-deep`  | `#2a0606`  | Background base              |
| `--maroon`       | `#4a0f0f`  | Envelope body                |
| `--red-royal`    | `#7b1e1e`  | Wax seal, accents            |
| `--gold`         | `#d4af37`  | Borders, ornaments           |
| `--gold-light`   | `#f7e08a`  | Headlines, highlights        |
| `--ivory`        | `#f5ecd7`  | Paper lining                 |
| `--cream`        | `#faf3e0`  | Body text                    |

---

## 📝 License & Attribution

This **project code** (HTML, CSS, JS) is yours to use and modify for the wedding.

The **placeholder audio** is a generated ambient tone — replace it with
properly licensed music before any public use.

The **placeholder images** are AI-generated demo assets — replace them with
your own photos for the real wedding.

---

## 💛 Credits

Made with love & light for **Imraj Molla & Khusbo** — 2027.

*Shaadi mubarak! 🎉*
