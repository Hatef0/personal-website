# AGENTS.md — instructions for AI coding assistants

## Project
Static multilingual personal website (EN / RU / KK, plus Persian RTL) for
Hatef Chalak, KBTU Information Systems student. Hosted on InfinityFree.

## Scope rules
- Keep the site static: HTML, CSS, vanilla JavaScript. No frameworks, no build step.
- Do NOT add login, forms with servers, trackers, or external scripts.
- Do NOT add or invent facts. Use only content already in `i18n.v3.js`
  unless the owner supplies new, true information.
- Never publish phone number, home address, grades, documents or secrets.

## Files
- `index.html` — structure only; text comes from `data-i18n` / `data-alt` keys.
- `i18n.v3.js` — the `T` object with keys for every language.
  Every key must exist in all four languages (en, ru, kk, fa).
- `app.v3.js` — language switcher. Keep it dependency-free.
- `style.v3.css` — styles. Keep colors as CSS variables in `:root`.

## Conventions
- Semantic HTML, one `<h1>`, landmarks (`header`, `nav`, `main`, `footer`).
- Every image needs meaningful alt text through a `data-alt` key.
- Keep focus outlines visible and support `prefers-reduced-motion`.
- File names are lowercase with dots as in the existing files (the server is case-sensitive).
- Save as UTF-8. Declare `lang` and `dir` on `<html>`.

## Commands
- Run locally: `python3 -m http.server 8000`
- No build, no package manager.

## Acceptance criteria before any change is accepted
1. Opens with no console errors; no missing files.
2. Switching EN / RU / KK / FA changes all visible text, title and description.
3. Works at 360 px width and at desktop width.
4. Keyboard navigation works; contrast stays readable.
5. No new dependency, no private data, no fabricated claims.
