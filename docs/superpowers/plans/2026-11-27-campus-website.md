# Campus Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 5-page static campus website for Silverpine University using only HTML, CSS, and vanilla JavaScript.

**Architecture:** Five static HTML pages sharing one stylesheet and one script file, with researched CC-licensed photos stored locally in `images/`. No build step — the site opens by double-clicking `index.html`.

**Tech Stack:** HTML5, CSS3 (custom properties, flexbox/grid), vanilla JavaScript (~80 lines in one file).

**Spec:** `docs/spec.md` (read alongside this plan)

## Global Constraints

- No frameworks, libraries, CDNs, web fonts, or build tools. Runtime must work offline.
- Only these local assets: `css/style.css`, `js/main.js`, `images/*.jpg`.
- Filenames lowercase and hyphen-separated; no spaces.
- Responsive at 360px, 768px, 1280px; no horizontal scroll at any width.
- Every page: semantic HTML5, `lang="en"`, `<title>`, meta description, same header + footer markup.
- JavaScript stays vanilla and total under ~80 lines across `js/main.js`.
- Images and attribution exactly as listed in the spec's image table (CC BY / CC0 only).

## Review Focus

1. A referenced file that doesn't exist on disk (broken img/link) — caught by Task 7's reference check.
2. Layout breaks or overflows at 360px width — caught by Task 6 viewport check.
3. Form submits with empty/invalid fields — caught by Task 5 validation test with empty submit.
4. JS throws on any page (e.g. missing element guarded) — caught by Task 6 console check on all 5 pages.
5. Image credits missing from footer — caught by Task 6 footer check.

---

### Task 1: Project scaffolding and images

**Files:**
- Create: `images/` (8 JPEGs listed in spec §5)
- Create: `css/`, `js/`, `docs/` directories
- Create: `IMAGE-CREDITS.md`
- Create: `README.md`

- [ ] **Step 1: Create the folder structure**

```powershell
New-Item -ItemType Directory -Path images, css, js -Force
```

- [ ] **Step 2: Download the 8 researched images to `images/` with the exact filenames from spec §5**

```powershell
$imgs = @{
  'campus-hero.jpg'     = 'https://upload.wikimedia.org/wikipedia/commons/4/49/Langston_University_-_Campus_Building.jpg'
  'campus-main.jpg'     = 'https://upload.wikimedia.org/wikipedia/commons/5/54/Rutgers_University_campus_building_in_April.JPG'
  'students-campus.jpg' = 'https://live.staticflickr.com/7393/9661935883_28810986d9_b.jpg'
  'orientation.jpg'     = 'https://live.staticflickr.com/3739/9515056203_c439a82068_b.jpg'
  'library.jpg'         = 'https://live.staticflickr.com/8155/7598409748_195865f6b1_b.jpg'
  'lecture-hall.jpg'    = 'https://live.staticflickr.com/8285/28073791093_f3e1204960_b.jpg'
  'graduation.jpg'      = 'https://live.staticflickr.com/3880/14660817335_67b8df3b0a_b.jpg'
  'campus-gate.jpg'     = 'https://upload.wikimedia.org/wikipedia/commons/0/0a/Stockholm_University_campus_building.jpg'
}
foreach ($k in $imgs.Keys) {
  Invoke-WebRequest -Uri $imgs[$k] -OutFile "images/$k" -UserAgent 'Mozilla/5.0'
}
```

- [ ] **Step 3: Verify all 8 files exist and are non-trivial JPEGs**

Run: `Get-ChildItem images | Select-Object Name, Length`
Expected: 8 files, each above 20,000 bytes.

- [ ] **Step 4: Write `IMAGE-CREDITS.md`** — one line per image: filename, title, creator, license name, license URL, source page (as recorded in the Openverse research above). Also write `README.md` with: how to open the site, page list, and how to rename the school.

- [ ] **Step 5: Commit**

```bash
git add images IMAGE-CREDITS.md README.md docs
git commit -m "chore: scaffold project, download CC-licensed images"
```

### Task 2: Shared stylesheet

**Files:**
- Create: `css/style.css`

**Interfaces:**
- Produces: classes used by every page — `.container`, `header.site-header`, `.nav-toggle` (hamburger button), `.nav-links`, `.nav-links .active`, `.btn`, `.btn-gold`, `.hero`, `.stats`, `.stat-number`, `.card-grid`, `.card`, `.table`, `.footer-grid`, `.error-text`, `.success-text`; mobile breakpoint at 768px; `body.nav-open` shows the mobile menu.

- [ ] **Step 1: Write `css/style.css`** — CSS custom properties (`--navy`, `--gold`, `--gray`, `--white`, `--max-width: 1100px`), a minimal reset, `.container` centering with 20px side padding, header (navy background, white text, flex nav), gold `.btn`, `.card` boxes with 1px border and `border-radius: 8px`, responsive `.card-grid` (`repeat(auto-fit, minmax(260px, 1fr))`), `.stats` strip, `.hero` (dark overlay text over image via a linear-gradient layer), footer (navy, three-column grid collapsing to one column), `.error-text` red / `.success-text` green, `.table` styling for tuition, media query at 768px hiding `.nav-links` into a dropdown shown when `body.nav-open`, `.nav-toggle` visible only under 768px.

- [ ] **Step 2: Sanity-check the CSS**

Run: `node -e "const c=require('fs').readFileSync('css/style.css','utf8'); if((c.match(/{/g)||[]).length!==(c.match(/}/g)||[]).length) process.exit(1)"`
Expected: exit 0 (braces balanced).

- [ ] **Step 3: Commit**

```bash
git add css/style.css
git commit -m "feat: add shared stylesheet"
```

### Task 3: Shared JavaScript

**Files:**
- Create: `js/main.js`

**Interfaces:**
- Consumes: DOM elements by class — `.nav-toggle`, `.nav-links`, `#year`, `[data-active]` (nav links), `.stat-number[data-target]` (home page only), `form[data-validate]` with inputs `[required]` and `type="email"`, `.form-status`.
- Produces: mobile menu toggle, auto year, active-link highlight, count-up animation, form validation with inline `.error-text` per field and a `.form-status` message. Never throws when an element is absent.

- [ ] **Step 1: Write `js/main.js`** — wrap each behavior in a `document.addEventListener('DOMContentLoaded', ...)` guard that first checks the element exists. Validation: on submit, clear old errors, check each required field non-empty and email against `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, show error text under the field, focus first invalid field, `preventDefault()` when invalid; when valid, `preventDefault()` and set `.form-status` to a thank-you message.

- [ ] **Step 2: Syntax check**

Run: `node --check js/main.js`
Expected: exit 0, no output.

- [ ] **Step 3: Commit**

```bash
git add js/main.js
git commit -m "feat: add shared site JavaScript"
```

### Task 4: Homepage (`index.html`)

**Files:**
- Create: `index.html`

**Interfaces:**
- Consumes: `css/style.css`, `js/main.js`, images `campus-hero.jpg`, `students-campus.jpg`; `.stat-number[data-target]` elements feeding Task 3's counter.

- [ ] **Step 1: Write `index.html`** per spec §2 — header with nav (Home active), hero (background image `campus-hero.jpg`, headline, subtext, "Apply Now" button linking `admissions.html`), stats strip with four `.stat-number[data-target]` values (e.g. 1965 founded year excluded; use 12000 students, 80 programs, 350 faculty, 60 clubs), feature cards (Academics → `courses.html`, Campus Life → `about.html`, Admissions → `admissions.html`) with `students-campus.jpg` in the campus-life card, news & events list (3 dated items), footer with three columns (quick links, contact line, credits line) and `<span id="year">`.

- [ ] **Step 2: Verify the page renders**

Run: open `index.html` in a browser.
Expected: hero image visible, stat numbers animate, nav active state on Home, footer year shows 2026.

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add homepage"
```

### Task 5: About, Courses, Admissions, Contact pages

**Files:**
- Create: `about.html`, `courses.html`, `admissions.html`, `contact.html`

**Interfaces:**
- Consumes: all Task 3 classes; `contact.html` and the apply section of `admissions.html` use `form[data-validate]`; remaining images from spec §5 (`campus-main.jpg`, `orientation.jpg`, `library.jpg`, `lecture-hall.jpg`, `graduation.jpg`, `campus-gate.jpg`).

- [ ] **Step 1: Write `about.html`** — history section with `campus-main.jpg`, mission/vision, campus facts cards, vertical timeline (founding → first graduates → new campus → today), leadership list, student-life image `orientation.jpg`.

- [ ] **Step 2: Write `courses.html`** — six program cards (Computer Science, Business Administration, Nursing, Graphic Design, Engineering, Education) each with `lecture-hall.jpg` or `library.jpg`, departments table, faculty highlights with placeholder names/roles.

- [ ] **Step 3: Write `admissions.html`** — requirements list, 4-step application process, tuition table (3 programs × in-state/out-state), FAQ using native `<details>`/`<summary>` (no JS), and an apply form (`data-validate`: name, email, program select, message) reusing the Task 3 validation.

- [ ] **Step 4: Write `contact.html`** — contact details (address, phone, admissions email), office hours table, `campus-gate.jpg` with caption, contact form (`data-validate`: name, email, subject, message), and a note that the map is an image placeholder.

- [ ] **Step 5: Test form validation**

Open `contact.html`, click Submit with all fields empty.
Expected: inline errors appear under each required field, nothing is "sent", focus moves to the first field. Then fill valid values and submit: a success message appears.

- [ ] **Step 6: Commit**

```bash
git add about.html courses.html admissions.html contact.html
git commit -m "feat: add about, courses, admissions, and contact pages"
```

### Task 6: Footer, credits, and cross-page consistency

**Files:**
- Modify: all five HTML pages

- [ ] **Step 1: Confirm every page has identical header and footer**

Check: each page's footer contains the quick-links list, the credits line ("Photos: Wikimedia Commons / Flickr, CC BY — see IMAGE-CREDITS.md"), and `<span id="year">`. Each page's nav has exactly 5 links with the current page's link carrying `class="active"`.

- [ ] **Step 2: Confirm the shared script tag**

Check: each page ends its `<body>` with `<script src="js/main.js"></script>` and its `<head>` links `css/style.css`.

### Task 7: Reference and responsive verification

**Files:**
- Create: `tools/check-refs.ps1` (small helper, kept with the project)

- [ ] **Step 1: Write `tools/check-refs.ps1`** — scan all `*.html` for `src="..."` and `href="..."` values that are local (not `http`, `#`, or `mailto:`), and assert each path exists on disk; exit non-zero with the list of missing files.

- [ ] **Step 2: Run the reference check**

Run: `pwsh tools/check-refs.ps1`
Expected: no missing files, exit 0. Fix any missing references before continuing.

- [ ] **Step 3: Responsive check**

Open each of the 5 pages; set viewport widths 360px and 768px in devtools.
Expected: nav collapses to hamburger that opens/closes on tap; no horizontal scrollbar; cards stack.

- [ ] **Step 4: Console check**

On each page, open the browser console.
Expected: zero errors and zero warnings.

- [ ] **Step 5: Commit**

```bash
git add tools/check-refs.ps1
git commit -m "test: add reference checker and verify all pages"
```