# AHS Zone websites

This repository contains the browser-ready files for AHS Zone, UniBridge Education, and the 21-page AHS Technologies site.

| To edit | Files |
|---|---|
| AHS Zone and UniBridge page titles, descriptions, and script loading | `index.html` and `unibridge.html` |
| AHS Zone and UniBridge layout and styling | `src/style.css` |
| AHS Zone and UniBridge page content and interactions | `src/app.jsx` |
| AHS Technologies page content | The individual HTML pages in `technologies/` |
| AHS Technologies styling and interactions | `technologies/site.css`, `technologies/site.js`, and `technologies/refine.js` |
| Form validation, submission, and Formspree routing | `assets/inquiry.js` routes UniBridge consultations separately from AHS Zone and AHS Technologies inquiries. |
| Website chat | `assets/chat.js` and `assets/chat.css` |

## Build the React pages

From the repository root, run `npm ci` and `npm run build`. This regenerates `assets/app.js` and `assets/app.css`. Both outputs were verified byte for byte against published commit `c76c0ee` when this backup was created.

## Local preview

From the repository root, run:

```sh
python -m http.server 8000
```

Open the [AHS Zone home page](http://localhost:8000/), [UniBridge](http://localhost:8000/unibridge.html), or [AHS Technologies](http://localhost:8000/technologies/index.html). These files can be previewed directly without a build step. Forms use the configured Formspree endpoints even in local preview.
