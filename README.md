# reapfx-landing

Personal portfolio site for Mouhamadou Djigo — single static page, no build step.

- Project grid linking to the other public repos
- Rate card for freelance services
- Contact section (email, Fiverr, Upwork, GitHub)

## Run locally

Just open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 8000
```

## Deploy

Static file — works as-is on GitHub Pages, Vercel, Netlify, or any static host. For GitHub Pages: enable Pages on this repo, source = `main` branch, root.

## Edit

Colors and type are set as CSS custom properties at the top of `index.html` under `:root` (light) and the `prefers-color-scheme: dark` block (dark) — change values there rather than scattered rules.
