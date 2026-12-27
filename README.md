# Digital Dinesh

One-page website for **Digital Dinesh**, the digital marketing studio founded by Dinesh Panjiyar.

Plain HTML, CSS and JavaScript in a single `index.html`, with no build step and no dependencies.

## Sections

- **Header:** black contact topbar, pill navigation, scroll progress bar
- **Hero:** typing headline, animated campaign-growth chart, counters
- **About:** founder photo that pops out of its circle on hover
- **Services:** 8 cards, including Website Design and Web Hosting
- **Tools:** 12 marketing tools with filter tabs
- **Process:** 4-step growth process
- **Contact:** animated contact panel and a floating-label form that prepares the visitor's message to send by WhatsApp or email

Theme: white, black (`#111114`) and red (`#e10600`), matching the logo.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deploy

Any static host works. For GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / root**.

## Files

```
index.html                      the whole site
images/digital-dinesh-logo.webp        header logo
images/digital-dinesh-logo-white.webp  footer logo
images/dinesh-cutout.webp              founder photo (background removed)
docs/profile-popout-prompt.md          reusable prompt for the pop-out photo effect
```
