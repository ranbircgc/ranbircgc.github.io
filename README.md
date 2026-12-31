# Ranbir Kalia | Portfolio

A static, recruiter-oriented portfolio for projects in applied AI and software engineering. Published through GitHub Pages at https://ranbircgc.github.io/.

## Run locally

No project dependency installation, build step, API key, or paid service is required. Use a modern browser and [Python 3](https://www.python.org/downloads/) for the local static server.

[Download ZIP](https://github.com/ranbircgc/ranbircgc.github.io/archive/refs/heads/main.zip), extract it, and open a terminal in the extracted `ranbircgc.github.io-main` folder. Alternatively, with Git installed:

```sh
git clone https://github.com/ranbircgc/ranbircgc.github.io.git
cd ranbircgc.github.io
```

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/. On Windows, use `py -3 -m http.server 8000 --bind 127.0.0.1` if `python3` is unavailable. Press Ctrl+C to stop the server. Do not double-click the HTML files: root-relative routes and assets require HTTP.

For a local structural and link check, run `python3 tests/check_static.py` (Python 3.9+; on Windows use `py -3 tests/check_static.py`). The site uses local HTML, CSS, JavaScript and fonts. The project examples are explanatory case studies, not hosted model inference. Follow each public repository's README to run the underlying projects.

## Structure

- Home: five-view interactive pixel portrait, project highlights, skills and contact.
- Projects: a filterable collection with source and case-study links.
- RAG Studio and AI Judge: detailed case studies with honest validation context and limitations.
- About: education, credentials, skills, leadership and contact.
- Static 404 page, sitemap, robots file and social preview.

The home pixel portrait uses the original side-profile illustration supplied by Ranbir, a mirrored opposite profile, and three matching AI-assisted illustrated views. The portrait follows pointer position and touch; the direction controls and keyboard work without automatic movement when reduced motion is enabled. No camera or sensor permission is requested.

The theme preference is stored locally in the browser. There is no external analytics, tracking pixel, third-party font service or contact-data collection. Reduced-motion preferences disable decorative motion, portrait depth and cross-document transitions. Essential content and navigation work with JavaScript disabled. A single 28px Optic crosshair is used on fine hover pointers, with a precise center hotspot and the same shape over links. A separate short decorative focus lock appears over interactive controls, and a finite click pulse acknowledges pointer interaction. Editable text and the selectable email address retain native text cursors; disabled controls, reduced-motion, touch and unsupported browsers retain native fallbacks. Static text stays selectable with the same Optic pointer. Every resume link opens the same PDF in a separate tab when the browser supports inline PDF viewing. The browser PDF viewer can save a local copy; browser settings may instead download PDFs. The web Gmail compose link may require sign-in, the mail app link opens the device email client, and a copy control lets visitors use any mail service.

## Design and quality

Design follows practical accessibility and performance guidance from the [WCAG 2.2 standard](https://www.w3.org/TR/WCAG22/) and [Core Web Vitals](https://web.dev/articles/vitals). Native [cross-document view transitions](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document) progressively enhance same-origin navigation without replacing browser history. Motion follows [Apple HIG motion](https://developer.apple.com/design/human-interface-guidelines/motion) and [web.dev animation performance](https://web.dev/articles/animations-guide) guidance. Space Grotesk is locally hosted under the included SIL Open Font License in `assets/`.

All pages use a restrictive same-origin Content Security Policy. Inline executable scripts require exact SHA-256 hashes, inline event handlers and embedded objects are blocked, and no remote scripts or requests are needed. The meta policy cannot set server-only headers such as frame-ancestors.

Only the public portfolio repository is deployed. Models and private project data are not hosted by the portfolio.
