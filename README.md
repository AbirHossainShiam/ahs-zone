# AHS Zone websites

This repository contains the browser-ready files for AHS Zone, UniBridge Education, and the 21-page AHS Technologies site.

| To edit | Files |
|---|---|
| AHS Zone and UniBridge page titles, descriptions, and script loading | `index.html` and `unibridge.html` |
| AHS Zone and UniBridge layout and styling | `assets/app.css` |
| AHS Zone and UniBridge page content and interactions | `assets/app.js` is the compiled React bundle. For component changes, edit the original React project and rebuild the bundle. The component source is outside this checkout. |
| AHS Technologies page content | The individual HTML pages in `technologies/` |
| AHS Technologies styling and interactions | `technologies/site.css`, `technologies/site.js`, and `technologies/refine.js` |
| Form validation, submission, and Formspree routing | `assets/inquiry.js` routes UniBridge consultations separately from AHS Zone and AHS Technologies inquiries. |
| Website chat | `assets/chat.js` and `assets/chat.css` |

## Local preview

From the repository root, run:

```sh
python -m http.server 8000
```

Open the [AHS Zone home page](http://localhost:8000/), [UniBridge](http://localhost:8000/unibridge.html), or [AHS Technologies](http://localhost:8000/technologies/index.html). These files can be previewed directly without a build step. Forms use the configured Formspree endpoints even in local preview.
