# Personal Portfolio Website

A glassmorphic portfolio website with separate interactive panels for **Basic Info**, **Skills**, and **Certificates**, smooth directional transitions, category filtering, a certificate preview modal, and dark/light glass themes.

## Files

- `index.html` — Semantic layout with separate panels (`#panel-info`, `#panel-skills`, `#panel-certificates`) and the certificate modal.
- `styles.css` — Frosted glassmorphism (`backdrop-filter`), ambient gradient orbs, mouse-tracking card spotlight, and panel transition animations.
- `data.js` — All personal info, skills, and certificates data in one place.
- `app.js` — Panel switching, sliding tab glider, filters, theme toggle, and modal logic.

## How to Customize

1. Open `data.js` and edit `window.PORTFOLIO_DATA.profile` with your name, role, bio, highlights, and social links.
2. Update `skills` with your own categories, skill names, proficiency levels (`0–100`), and tags.
3. Update `certificates` with your certificates. To display an image of a certificate, place the image inside an `assets/` folder and set `image: "assets/your-certificate.png"`.

## Running Locally

You can open `index.html` directly in your browser, or run a local static server from this folder:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.
