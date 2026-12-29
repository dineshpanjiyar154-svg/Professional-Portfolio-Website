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
- **Contact:** animated contact panel and a floating-label form that emails enquiries to info@dineshpanjiyar.com.np

Theme: white, black (`#111114`) and red (`#e10600`), matching the logo.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deploy

Any static host works. For GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / root**.

## Contact form email

The form posts to `/api/contact`, a Vercel function that sends the enquiry through the
cPanel mailbox over SMTP. If that fails, it falls back to FormSubmit.

Set these in **Vercel → Project → Settings → Environment Variables**, then redeploy:

| Name | Value |
|---|---|
| `SMTP_USER` | `info@dineshpanjiyar.com.np` |
| `SMTP_PASS` | the mailbox password (cPanel → Email Accounts) |
| `SMTP_HOST` | optional, default `r60.merodns.com` |
| `SMTP_PORT` | optional, default `465` |
| `MAIL_TO` | optional, default `info@dineshpanjiyar.com.np` |

## Files

```
index.html                      the whole site
api/contact.js                  Vercel function that emails contact-form enquiries
images/digital-dinesh-logo.webp        header logo
images/digital-dinesh-logo-white.webp  footer logo
images/dinesh-cutout.webp              founder photo (background removed)
docs/profile-popout-prompt.md          reusable prompt for the pop-out photo effect
```
