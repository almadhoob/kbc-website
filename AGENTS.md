# Khaleeji Bavarian Club

## Project conventions

- This is a static, English-first SPA. Keep production code in `index.html`, `styles.css`, and `app.js`. It must run by opening `index.html` directly via `file://`, without a server or build step.
- Use vanilla HTML, CSS, and JavaScript. Do not add frameworks, libraries, external fonts, analytics, remote assets, or runtime network calls. The existing Instagram and Mastodon links are outbound navigation, not resource dependencies.
- Use `DESIGN.md` as the visual source of truth. Use local system font stacks, the supplied `logo.png`, and inline SVG or CSS for decorative geometry. Do not reproduce the FC Bayern München crest.
- Work from the current files and preserve unrelated user edits. Keep the club name, fanclub ID `10921434`, and existing social profile destinations accurate. Do not invent club facts or contact details.

## Navigation and accessibility

- Keep Home, Local, Global, and Connect mapped to `#home`, `#community`, `#global`, and `#connect`, respectively. Preserve deep links, browser Back/Forward, active-link state, heading focus, and the mobile menu.
- Keep one `h1` in the active view, semantic landmarks, a working skip link, visible keyboard focus, and reduced-motion support.
- Mark Arabic text with `lang="ar" dir="rtl"` and isolate it when mixed with other text. Mark German text with `lang="de"`. Do not add a language switcher or translated routes.

## Verification

- Run `node --check app.js` after changing JavaScript, if Node is available. Node is not needed to run the site.
- Open `index.html` directly in a browser. Check desktop and 360px layouts, keyboard access, all routes and their focus states, Back/Forward, and that no off-origin resources load.
