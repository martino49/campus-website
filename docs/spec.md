# Spec: Harambee University Campus Website

**For:** Web Development assignment
**Stack:** Plain HTML5, CSS3, vanilla JavaScript. No frameworks, no build step.
**Deliverable:** A 5-page static campus website that opens by double-clicking `index.html`.

## 1. Project Identity

- Fictional institution: **Harambee University**, Karatina, Nyeri County, Kenya
- Motto: **"Elimu ni mwanga"** (Education is light); repeated in the footer and hero
- Palette: navy `#1b2a4a`, accent gold `#c9a227`, light gray `#f4f6f8`, white
- Typography: system font stack (Arial/Helvetica) — no web fonts, so the site works offline
- Simple, clean styling suitable for grading: clear structure, readable names, no clever tricks

## 2. Pages (5)

| File | Sections |
|---|---|
| `index.html` | Header/nav, hero ("Karibu!"), stats strip, feature cards (Academics / Campus Life / Admissions), news & events, footer |
| `about.html` | History (founded 1965), mission & vision, milestones timeline, campus life, leadership |
| `courses.html` | Programmes grid (6 programmes), departments table, lecturer highlights |
| `admissions.html` | KCSE requirements, KUCCPS application steps, KSh tuition table, FAQ accordion, apply form |
| `contact.html` | Contact details, office hours, campus location image, contact form |

## 3. Kenyan context

- Address: Karatina–Mukurwe-ini Road, P.O. Box 1013-10103, Karatina, Nyeri County, Kenya
- Phone `+254 7xx xxx xxx`; emails at `harambee.ac.ke`; fees in KSh (Kenyan shillings)
- Admissions: KCSE grades, KUCCPS placement, self-sponsored (Module II) options, HELB loans and bursaries
- Names of staff, alumni, and places are Kenyan; British/Kenyan spellings (programme, centre, enrolment)

## 4. Shared Components

- `css/style.css` — CSS custom properties for colors/spacing, reset, `.container` (max-width 1100px), header with `.nav-links`, hamburger for mobile (<=768px), footer, button/card/table/form styles
- `js/main.js` — mobile menu toggle (with `aria-expanded`), footer year, active nav highlight, stat counters (with safety net), form validation
- Every page links the same CSS/JS files and repeats the same header and footer

## 5. JavaScript Behavior (vanilla)

1. Hamburger button toggles `.nav-open` on the body and flips `aria-expanded`.
2. Footer copyright year set to current year automatically.
3. Nav link for the current page gets `.active` based on `location.pathname`.
4. Stat numbers on the home page count up when scrolled into view (IntersectionObserver), with a 2-second safety net that shows final values if an element is never animated.
5. Contact form + admissions apply form: block submit when required fields are empty/whitespace or email fails a simple regex; show inline errors with `role="alert"` and `aria-describedby`; show a `role="status"` success message on valid submit (no backend).

## 6. Images (researched, Kenyan, CC licensed)

Downloaded into `images/` with filenames. All photos show real Kenyan
campuses, students, and staff (Strathmore, University of Nairobi, JKUAT,
SICSS Nairobi) — Harambee University is fictional, so these stand in for its
campus. Each page's alt text describes what the photo actually shows.

| File | Used on | Source / Licence |
|---|---|---|
| `campus-hero.jpg` | index.html hero (CSS background) | Aerial view of Strathmore University Keri campus, Strathmore University Kenya, CC BY-SA 4.0 (Wikimedia Commons) |
| `campus-main.jpg` | about.html hero + figure | Strathmore University Student Centre, Strathmore University Kenya, CC BY-SA 4.0 (Wikimedia Commons) |
| `students-campus.jpg` | index.html (admissions card) | Students, Wayamo Foundation, CC BY-SA 2.0 (Flickr) |
| `orientation.jpg` | about.html (campus life), courses.html (Education) | Tree Planting Day at Chiromo Campus, Aaron.odanga, CC BY-SA 4.0 (Wikimedia Commons) |
| `library.jpg` | courses.html hero | JKUAT Juja Campus Main Library, Stephenwanjau, CC BY-SA 3.0 (Wikimedia Commons) |
| `lecture-hall.jpg` | index.html (campus life) | University cross-culture Week heritage presentation, Joseph, CC BY-SA 4.0 (Wikimedia Commons) |
| `graduation.jpg` | admissions.html hero, index.html (admissions), courses.html (Business) | SICSS Nairobi 2026 group photo, Queen Asali, CC BY-SA 4.0 (Wikimedia Commons) |
| `campus-gate.jpg` | contact.html hero + figure | JKUAT Main Campus Gate A, Onsomu, CC BY-SA 4.0 (Wikimedia Commons) |
| `kenyatta-gate.jpg` | index.html (academics), courses.html (Engineering) | Kenyatta University, Rotsee2, CC BY-SA 3.0 (Wikimedia Commons) |
| `prog-computer.jpg` | courses.html (Computer Science) | Students at computers, AMISOM, CC0 1.0 (Rawpixel) |
| `prog-design.jpg` | courses.html (Graphic Design) | Outreach Program at Pro Arte art studio, U.S. Embassy South Africa, CC0 1.0 (Rawpixel) |
| `prog-classroom.jpg` | courses.html (Education) | Outreach Program at Pro Arte classroom, U.S. Embassy South Africa, CC0 1.0 (Rawpixel) |
| `prog-lab.jpg` | courses.html (Nursing) | USAMRUK microscopy training, US Army Africa, CC BY 2.0 (Flickr) |

Photos are downscaled to at most 1600px wide (`tools/resize-images.ps1`) so the whole site stays about 3 MB and runs offline. Full attribution strings are in `IMAGE-CREDITS.md`, and a credits line appears in the footer of every page.

## 7. Non-Functional Requirements

- Every page uses semantic HTML5 (`header`, `nav`, `main`, `section`, `footer`) and includes `lang="en"`, a `<title>`, and a meta description.
- Responsive at 360px, 768px, and 1280px; no horizontal scrolling (wide tables scroll inside `.table-scroll`).
- All internal links relative; every referenced asset (image/css/js/url) exists on disk — verified by `tools/check-refs.js` before hand-off.
- No external network requests at runtime (works offline in a classroom).
- Filenames lowercase, hyphen-separated; no spaces.
- Form fields link to their error messages via `aria-describedby`; errors are `role="alert"`, the success message is `role="status"`.

## 8. Out of Scope

Backend, real form submission, login, database, frameworks, web fonts, build tooling, interactive map.