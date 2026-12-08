# AEGIS public research site

Public GitHub Pages portfolio and fixed synthetic demonstration for AEGIS AI Security Lab. The separate lab repository remains private. No lab databases, raw reports, credentials, source snapshots or advisory archives are included here.

The demo displays three authored examples; it does not execute Python, scan input, call models or contact an API. Historical aggregate research results are labelled with scope and limitations. Full private evidence is not represented as a public reproducibility package.

## Run and verify

```bash
python3 -m http.server 8044 --bind 127.0.0.1 --directory site
```

In another terminal, `npm ci --ignore-scripts`, `npx playwright install chromium`, then `npm test`. For the complete engine matrix, install Firefox/WebKit with Playwright and run `AEGIS_BROWSER_MATRIX=1 npm test`. `python3 scripts/check_site.py` checks local links, the publication file inventory and the no-provider/no-API boundary. Browser tests cover fixed example selection, keyboard use, responsive layouts, 320px reflow, forced-colors/reduced-motion emulation, navigation, console errors and presentation controls. Safari/WebKit uses Option+Tab when its default link-tab policy requires it. WebKit screenshot-helper inline styles are rejected by the strict CSP; application console health is asserted before artifact capture, without weakening CSP. Screenshots/videos used to create the public assets contain only this site's authored public content.

`site/` is the only directory uploaded to Pages. Deployment uses exact action commits, read-only checkout credentials and a separate deployment job with `pages: write` / `id-token: write`. No backend or account system is deployed. GitHub's hosting privacy policy applies; no analytics or third-party assets are added.

Pinned official @axe-core/playwright and axe-core 4.12.1 development tooling audits supported WCAG A/AA tagged rules through 2.2 on all six HTML pages, without rule exclusions or weakening CSP. The brand link uses its visible text as its accessible name. Tests report both violations and incomplete/needs-review items; zero automatic violations does not establish conformance. The video fallback download link may need contextual human review. Audit code is not part of the 13 deployed site assets; real screenreader/browser-menu-zoom and disabled-user sessions remain unperformed.

## Content

- `index.html`: interactive synthetic examples with explicit fixed detector labels.
- `onderzoek.html`: curated historical AEGIS-001/002 and ML-001 summaries, including partial coverage and false positives.
- `presentatie.html` and `aegis-presentatie.pdf`: six rendered slides.
- `rondleiding.html`, captioned `aegis-demo.mp4` and WebVTT: actual silent browser recording with transcript.
- `over.html`: scope, privacy, accessibility limits and contact expectations.

No human review, production readiness, CVE credit, certification or academic endorsement is claimed. This public site is not the authenticated local lab dashboard. The source is licensed under Apache-2.0.

Audit compatibility: both packages are pinned before the [reported 4.14/Firefox 159 ARIA-reflection crash](https://github.com/dequelabs/axe-core/issues/5549). The [upstream correction](https://github.com/dequelabs/axe-core/pull/5561) was not released when checked on 2026-12-08. Revisit after a corrected official release and rerun the complete matrix; no rule exclusions or custom vendor patches are used.
