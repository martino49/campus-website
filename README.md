# Silverpine University — Campus Website

A 5-page campus website for the Web Development assignment, built with plain
HTML, CSS, and a small amount of vanilla JavaScript. No frameworks, no build
step, no internet connection needed at runtime.

## How to open

Double-click `index.html`, or open it in any browser. Every page works
straight from the file system.

## Pages

| File | Contents |
|---|---|
| `index.html` | Hero, stats, feature cards, news & events |
| `about.html` | History, mission & vision, campus facts, timeline, leadership |
| `courses.html` | Programs, departments, faculty highlights |
| `admissions.html` | Requirements, application steps, tuition, FAQ, apply form |
| `contact.html` | Contact details, office hours, map image, contact form |

## Files

- `css/style.css` — the only stylesheet (colors, layout, responsive rules)
- `js/main.js` — mobile menu, footer year, active nav link, stat counters, form validation
- `images/` — photos (see `IMAGE-CREDITS.md` for licenses)
- `docs/spec.md` — the assignment specification this site was built from
- `docs/superpowers/plans/2026-11-27-campus-website.md` — the implementation plan

## Checking the site (optional)

Small Node/browser helpers used to verify the site — no installs needed:

```bash
node tools/check-refs.js          # every linked file exists
node tools/check-consistency.js   # same header/footer/nav on all 5 pages
node tools/form-selftest.html     # open in a browser: tests form validation
node tools/iframe-360-check.html  # open in a browser: 360px overflow + hamburger test
```

## Customizing for your own school

1. Replace "Silverpine University" with your school's name (find & replace in
   all five HTML files).
2. Edit the text in each page's `<main>` section — the structure stays the same.
3. To change colors, edit the CSS custom properties at the top of `css/style.css`
   (`--navy`, `--gold`, `--gray`).
4. Swap the photos in `images/` and update `IMAGE-CREDITS.md` accordingly.