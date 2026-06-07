# Growin' Green — Legal pages

Static, bilingual (EN/ES) legal pages for the **Growin' Green** mobile app, hosted on GitHub Pages.

| Page | URL |
| --- | --- |
| Home | https://punto-y-coma-development.github.io/growing-green-legal/ |
| Privacy Policy | https://punto-y-coma-development.github.io/growing-green-legal/privacy.html |
| Terms of Service | https://punto-y-coma-development.github.io/growing-green-legal/terms.html |
| Account Deletion | https://punto-y-coma-development.github.io/growing-green-legal/account-deletion.html |

## Editing
- Plain static HTML — no build step. Each document embeds both languages; `assets/i18n.js`
  toggles `<html lang>` and the CSS in `assets/styles.css` shows/hides `[data-lang]` blocks.
- Update the "Last updated" date in each page when you change its content.
- `terms.html` has a `[Governing jurisdiction — confirm]` placeholder — set it before relying
  on the Terms publicly.

Served from the `main` branch root (`.nojekyll` disables Jekyll).
