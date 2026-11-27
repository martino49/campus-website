# Harambee University — Campus Website

A 5-page campus website for the Web Development assignment, built with plain
HTML, CSS, and a small amount of vanilla JavaScript. No frameworks, no build
step, no internet connection needed at runtime.

Harambee University is a fictional Kenyan university (Karatina, Nyeri County)
created for this assignment. Motto: *Elimu ni nguvu* — education is strength.

## How to open

Double-click `index.html`, or open it in any browser. Every page works
straight from the file system.

## Pages

| File | Contents |
|---|---|
| `index.html` | Hero, stats, feature cards, news & events |
| `about.html` | History, mission & vision, milestones timeline, campus life, leadership |
| `courses.html` | Programmes, departments, lecturer highlights |
| `admissions.html` | KCSE requirements, KUCCPS steps, tuition, FAQ, apply form |
| `contact.html` | Contact details, office hours, campus photo, contact form |

## Files

- `css/style.css` — the only stylesheet (colors, layout, responsive rules)
- `js/main.js` — mobile menu, footer year, active nav link, stat counters, form validation
- `images/` — photos (see `IMAGE-CREDITS.md` for licenses)
- `docs/spec.md` — the assignment specification this site was built from
- `docs/superpowers/plans/2026-11-27-campus-website.md` — the implementation plan

## Customizing for your own school

1. Replace "Harambee University" with your school's name (find & replace in
   all five HTML files), and update the Karatina address, phone numbers, and
   `@harambee.ac.ke` emails on `contact.html`.
2. Edit the text in each page's `<main>` section — the structure stays the same.
3. To change the county, tuition figures (KSh), or KCSE grade requirements, see
   `about.html`, `admissions.html`, and `courses.html`.
4. To change colors, edit the CSS custom properties at the top of `css/style.css`
   (`--navy`, `--gold`, `--gray`).
5. Swap the photos in `images/` and update `IMAGE-CREDITS.md` accordingly.

## Tools (no install needed)

```bash
node tools/check-refs.js          # every linked file exists (incl. CSS url())
node tools/check-consistency.js   # same header/footer/nav on all 5 pages
node tools/form-selftest.html     # open in a browser: tests form validation
node tools/iframe-360-check.html  # open in a browser: 360px overflow + hamburger test
pwsh tools/resize-images.ps1      # shrink photos over 1600px wide (idempotent)
```