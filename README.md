# Portfolio – Hilqya M. Kabemba

**Live site: https://hilqya-mupoyi-portfolio.vercel.app/**

Single-page portfolio in plain HTML, CSS and JavaScript (no framework, no build step).
English by default, French with the EN/FR button (the choice is remembered).

## Structure

```
index.html          The whole page (sections: hero, about, projects, skills, journey, contact)
css/styles.css      All styles (dark theme, blue accent, responsive)
js/i18n.js          English and French texts + language switch
js/projects.js      Project data (EN/FR), cards, filters and the details window
js/main.js          Menu, active section, animations, contact form, copy email
assets/images/      Photo and favicon
assets/projets/     Project screenshots
assets/cv/          CV in PDF (EN and FR); the "Download CV" button follows the language
```

## Run locally

Open `index.html` in a browser, or use VS Code's Live Server.

## Common edits

- **Add a project:** copy one object in `PROJECTS` (js/projects.js), change the texts in `en` and `fr`, add the screenshots in `assets/projets/`.
- **Change a text:** find its key in `js/i18n.js` (same key in `en` and `fr`).
- **Contact form:** create a free form at https://formspree.io and paste its ID in `FORMSPREE_ID` (js/main.js). While empty, the form opens the visitor's email app.
- **After a change in CSS/JS:** raise the `?v=` number in index.html so browsers load the new file.
