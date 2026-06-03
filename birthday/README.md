# Happy 26th Birthday, Pratiksha

A romantic, interactive birthday surprise built with **React**, **Vite**, **Framer Motion**, and **React Router** — pure CSS, no UI frameworks.

## Quick start

```bash
cd birthday
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Add your photos

1. Copy images into `public/photos/` using the structure in [`public/photos/README.md`](public/photos/README.md).

2. **Important:** Convert `img-10.HEIC` to `img-10.jpg` (Safari sometimes shows HEIC; Chrome/Firefox often do not).

3. Optional: optimize images (1600px max width) for mobile.

| Your file | Copy to |
|-----------|---------|
| `main-1.jpg` | `public/photos/main-1.jpg` |
| `child-1.jpg`, `child-2.jpg` | `public/photos/childhood/` |
| `img-1.jpg` … `img-9.jpg`, `img-10.jpg` | `public/photos/memories/` |
| `winnie-1.jpg` … `winnie-5.jpg` | `public/photos/winnie/` |

## Edit personal text

Open **`src/data/content.js`**:

| Export | What to change |
|--------|----------------|
| `SITE.madeBy` | Your name in the footer |
| `SITE.name`, `SITE.age`, `SITE.birthdayDate` | Header details |
| `WHY_I_LOVE_YOU` | “Why I Love You” paragraph |
| `BIRTHDAY_MESSAGE` | Letter in the envelope section |

## Edit photo captions & categories

Open **`src/data/photos.js`** — update `caption`, `alt`, or add/remove entries.

## Optional background music

1. Add an MP3 file: `public/music/romantic.mp3`
2. Music starts **muted** until the guest taps “Music Off” on the landing screen.

## Project structure

```
birthday/
├── public/photos/          # Your images
├── public/music/           # Optional romantic.mp3
├── src/
│   ├── components/         # UI sections
│   ├── data/               # Text & photo config (edit here)
│   ├── hooks/              # Scroll & confetti logic
│   └── styles/global.css   # All styling (mobile-first)
├── index.html
└── package.json
```

## Build & deploy

```bash
npm run build
npm run preview   # test production build locally
```

Output is in `dist/`.

### Vercel (recommended)

1. Push this repo to GitHub.
2. Import project on [vercel.com](https://vercel.com).
3. Set **Root Directory** to `birthday`.
4. Build command: `npm run build` — Output: `dist`.
5. Deploy; share the URL with Pratiksha on June 23!

### Netlify

1. Build locally: `npm run build`
2. Drag the `dist` folder to [Netlify Drop](https://app.netlify.com/drop), **or** connect GitHub with base directory `birthday` and publish `dist`.

### GitHub Pages

Add to `vite.config.js`:

```js
base: '/your-repo-name/',
```

Then:

```bash
npm run build
# Push dist/ to gh-pages branch (or use GitHub Actions)
```

### Custom domain

In Vercel/Netlify dashboard → Domains → add your domain and follow DNS instructions.

## Features

- Envelope “Click to Open” reveal
- Word-by-word “Why I Love You” animation
- Photo gallery with filters (All / Childhood / Moments / Winnie)
- Lightbox with keyboard arrows, swipe on mobile
- Virtual cake — blow out candles, confetti when all are out
- Floating hearts, confetti buttons, age counter
- Responsive hamburger nav on mobile
- Lazy-loaded images with skeleton placeholders
- Accessible semantics & focus styles

## Tech

- React 19 + Vite 6
- Framer Motion 12
- React Router 7
- Pure CSS3 (no Tailwind/Bootstrap)

Made with love for Pratiksha.
