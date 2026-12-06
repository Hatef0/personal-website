# Personal Website — Hatef Chalak

Multilingual personal website of Hatef Chalak, Information Systems student at
Kazakh-British Technical University (KBTU). Built for Software Engineering,
TSIS #01 (vibe-coded personal website).

- **Live site (HTTPS):** https://ChalakHatef.freedev.app
- **Repository:** https://github.com/Hatef0/personal-website
- **Launch date:** 2026-12-06
- **Final commit:** 443bf11863295e630667f8ee8f1e49dcd1ba51ce

## Scope

A static, single-page personal site presenting education, completed subjects,
interests, achievements, extracurricular activities, projects, future plans and
contact details. It supports **English, Russian, Kazakh** and Persian (RTL),
and works on desktop and mobile.

Excluded on purpose: login/authentication, forms, a backend, a database, and
any private data (phone number, home address, grades, documents).

## Project structure

```
index.html      page structure (semantic HTML, data-i18n attributes)
style.v3.css    styles (responsive grid, dark theme, reduced-motion support)
i18n.v3.js      all text for EN / RU / KK / FA (content kept separate from markup)
app.v3.js       language switcher (sets lang, dir, title, meta description)
assets/
  hatef-photo.jpg    portrait (640x800)
  hatef-banner.jpg   interests photo (900x675)
```

## How language switching works

Every visible text node has a `data-i18n` key. `app.v3.js` reads the chosen
language (button click, `?lang=xx` in the URL, or the value saved in
`localStorage`), then fills the text from the `T` object in `i18n.v3.js`,
updates `<html lang>` and `dir`, the page `<title>` and the meta description.

## Run locally

No build step or dependencies are needed.

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Upload `index.html`, `style.v3.css`, `i18n.v3.js`, `app.v3.js` and the
`assets/` folder into `htdocs/` of the InfinityFree hosting account
(File Manager or FTP). Open the HTTPS URL and test every language.

## Acceptance criteria (summary)

- Site opens over HTTPS with no broken links or missing assets.
- EN, RU, KK content is complete and switchable from the top bar on every view.
- Layout works on desktop and mobile; navigation works with the keyboard.
- Page language is declared correctly, UTF-8 is used, Kazakh letters display.
- No private identifiers are published.

## Credits and licenses

- Fonts: Sora, Unbounded, Vazirmatn via Google Fonts (SIL Open Font License).
- Photographs: taken by or of the author, used with his own permission.
- No third-party JavaScript libraries or CSS frameworks are used.
- AI assistance: the first version and later edits were produced with an AI
  coding assistant and reviewed by the author (see the AI evidence PDF).
