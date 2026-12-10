# Lernex website

Landing page for the Lernex learning app. Plain HTML, CSS and JS, so there is no build step.

## Files

```
index.html        page content
style.css         design (dark theme, red accent, frosted glass navbar)
script.js         settings, countdown, screenshot carousel
assets/
  logo.jpg        app logo (original, unchanged)
  founder.jpg     creator photo (original, unchanged)
  screens/        screenshots for the phone carousel
```

## Change things

Open `script.js`. The settings are at the top:

- `DOWNLOAD_URL`: the link every "Download" button uses. It is a fake link right now.
- `SCREEN_COUNT`: number of screenshots in the carousel (12).
- `EXAM_DATE`: target date of the live countdown.

## Add your 12 screenshots

Put phone screenshots in `assets/screens/` named `screen-01.jpg` to `screen-12.jpg`.
Use portrait phone screenshots (about 9:19 ratio, like 1080x2340). Any slot without a file shows a placeholder.

## Social links

In `index.html`, find the `About` section and replace the `href="#"` of Instagram, WhatsApp and TikTok with your real links, then remove `data-placeholder` from those links.

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder.

## Host it

Works on any static host, such as Cloudflare Pages (like hidara.pages.dev), Netlify or Vercel. Point it at this repo with no build command and `/` as the output folder.
