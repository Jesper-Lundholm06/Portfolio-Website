# Jesper Lundholm — Portfolio

A minimalist, professional portfolio built with **React + Vite** and **React Router**.

## Getting started

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:5173).

## Build

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

## Where to edit things

| What | File |
| --- | --- |
| Name, email, GitHub, LinkedIn | `src/data/site.js` |
| Project content (cards + project pages) | `src/data/projects.js` |
| Colors, fonts, spacing | `src/index.css` (CSS variables at the top) |
| Home page sections | `src/components/*.jsx` |
| Project page layout | `src/pages/ProjectPage.jsx` |

### Replace the profile photo
In `src/components/Hero.jsx`, swap the placeholder for:
```jsx
<div className="hero__photo-placeholder">
  <img src="/your-photo.jpg" alt="Jesper Lundholm" />
</div>
```
Put `your-photo.jpg` in the `public/` folder.

### Add project images
Edit `src/pages/ProjectPage.jsx` and pass items to the gallery:
```jsx
<Gallery items={[
  { src: '/yatzy-1.jpg', alt: 'Live detection', caption: 'Real-time dice reading' },
  { src: '/yatzy-2.jpg', alt: 'Scoreboard' },
]} />
```
Images go in the `public/` folder.

### Add a project video
In `src/pages/ProjectPage.jsx`:
```jsx
<VideoSection src="https://www.youtube.com/embed/VIDEO_ID" />
// or a local file:
<VideoSection src="/demo.mp4" type="file" />
```

### Add a new project
Add an object with a unique `slug` to the array in `src/data/projects.js`.
A card and a page at `/projects/your-slug` are generated automatically.

## Deploy to Netlify

1. Push this folder to a GitHub repository.
2. In Netlify: **Add new site → Import from Git**.
3. Build command: `npm run build` · Publish directory: `dist`.

`netlify.toml` and `public/_redirects` are already set up so that React Router
routes (like `/projects/yatzy`) resolve correctly on refresh.
