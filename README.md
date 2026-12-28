# Abdul Waris, portfolio

A one-page site in plain HTML, CSS and JavaScript, built with Vite.

```bash
npm install
npm run dev      # local preview
npm run build    # production files in dist/
```

Use `npm run dev` rather than opening `index.html` directly; the scripts and images need a server.

| To change | Edit |
|---|---|
| Text, jobs, contact details | `index.html` |
| Shop and school demos | `js/demos.js` |
| Skills and where they were used | `js/skills.js` |
| Projects | `js/projects.js`, with `desktop.webp` (1440x900) and `phone.webp` (390x844), plus `desktop-small.webp` (800px wide) and `phone-small.webp` (360px wide) for the opening wall, in `public/projects/<id>/` |
| WhatsApp number and email used by the form | top of `js/contact.js` |
| Résumé | `public/resume.pdf` |
| Colours and type | variables at the top of `css/style.css` |
| Motion | `css/animations.css` and `js/main.js` |

Visitors who ask their device for reduced motion get a still version.
