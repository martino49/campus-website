# Harambee University website: project documentation

A five page campus website for Harambee University, a fictional Kenyan
university in Karatina, Nyeri County. It was built for the Web
Development assignment. The site opens by double-clicking `index.html`
and runs straight from the file system, with no internet connection and
no build step.

## Why we built it

The assignment asked for a small website that looks like something a
real institution could put online, so the goals were:

- practise semantic HTML and modern CSS on a realistic brief instead of
  a toy page
- keep the code plain enough for anyone to open and read
- make it work offline in a classroom, with no installs and no server
- build something a Kenyan student would recognise: Kenyan campus
  photos, KCSE entry grades, KUCCPS placement, HELB loans, and fees in
  Kenyan shillings

Harambee University is fictional, which keeps the project from making
claims about a real institution. The photos are real and every one of
them is credited.

## What the site is built with

HTML5 supplies the structure: `header`, `nav`, `main`, `section`,
`article`, and `footer` for the page skeleton, `h1` to `h4` for
headings, `a` and `img` for links and photos, `figure` and
`figcaption` for photos with captions, `table` for the fees and office
hours, `form` with `label`, `input`, `select` and `textarea` for the
two forms, `details` and `summary` for the questions list, and `ul` and
`li` for the lists.

CSS supplies the look: flexbox for the header, grid for the card and
news columns, media queries for small screens, a sticky header, a dark
gradient layered over photos for the hero banners, and borders and
rounded corners for the cards and boxes.

There is no JavaScript, no framework, and no web font. The site uses
the system font stack (Arial, Helvetica, Segoe UI) so nothing is
fetched while it runs. The photos are 13 Creative Commons images of
Kenyan campuses and students.

## The pages and what each one is for

- `index.html` is the front door: a welcome hero, the university at a
  glance (students, programmes, lecturers, clubs), the three paths a
  visitor usually wants (academics, campus life, admissions), and this
  month's news.
- `about.html` is who the university is: history from 1965, mission
  and values, milestones, campus life, and the leadership.
- `courses.html` is what you can study: six programme cards, the
  departments table, and three lecturers.
- `admissions.html` is how to get in: entry requirements, the four
  application steps, tuition in KSh, and answers to common questions.
- `contact.html` is how to reach the university: address, phone,
  email, office hours, a photo of the campus gate, and a message form.

## How the main features work

- The header stays at the top while the page scrolls, and the link for
  the page you are on is marked in gold.
- The mobile menu runs on a hidden checkbox and its label. Tapping
  "Menu" checks the box and CSS shows the links, so no script is
  needed. The checkbox can still be reached with the Tab key, and the
  focus ring appears on the Menu button.
- Both forms use the browser's own checking: required fields must be
  filled in and the email must look like an email address. Nothing is
  sent anywhere, which suits a static site with no backend.
- The questions list uses `details` and `summary`, so each answer
  opens and closes on its own.
- Wide tables sit in a scroll container, so on a phone they scroll
  sideways inside the page instead of pushing the page wider.

## Responsive design

Most of the responsiveness comes from the grids themselves, which
change their column count to fit the window. Two breakpoints handle
the rest:

| Width | What changes |
|---|---|
| under 992px | `.split` stacks into one column |
| under 768px | Nav becomes the Menu button with a drop-down panel, the stats strip drops from 4 columns to 2, the footer grid becomes one column, and the home hero heading shrinks |

## Accessibility

- `lang="en"`, a `<title>`, and a meta description on every page
- Landmark elements (`header`, `nav`, `main`, `footer`) instead of div soup
- Every image has alt text that describes what the photo shows
- Every form field has a `<label for>` pointing at it
- The mobile menu works from the keyboard, and the focus ring is visible
- The FAQ uses native `<details>` and `<summary>`, which open and close
  without any script
- Error messages come from the browser, so screen readers announce them
  the way users expect

## Kenyan context

Harambee University is fictional, but the details around it are real:
the address on Karatina–Mukurwe-ini Road, phone numbers in the +254
range, tuition listed in KSh, KCSE entry grades, KUCCPS placement,
HELB loans and bursaries, and the motto "Elimu ni mwanga". The photos
are real Kenyan campuses and students under Creative Commons licences,
credited in `IMAGE-CREDITS.md` and in the footer of every page. Staff,
alumni, and milestone dates are invented for the assignment. Spelling
follows Kenyan British usage: programme, centre, enrolment.

## Testing

- `node tools/check-refs.js` followed every local reference (83 of
  them, across the five pages and the stylesheet, including the
  `url()` values in CSS) and confirmed each file exists on disk
- `node tools/check-consistency.js` compared the five pages and
  confirmed they share the same nav (exactly five links, the current
  one active), the same footer and credits line, and that no page
  contains a `<script>` tag
- `tools/iframe-360-check.html` was opened in a browser: each page
  rendered inside a 360px iframe with no horizontal overflow, and the
  Menu button is visible at that width
- All five pages were opened straight from the file system with no
  server

## Possible improvements

- A backend for the two forms so submissions reach a real inbox
- A linked map on the contact page instead of the gate photo
- More pages, such as a news archive or a student portal

## Conclusion

The site meets the assignment with five connected pages, one
stylesheet, and no JavaScript. It opens offline, holds up at 360px,
and can be checked at any time with the two Node tools. Every design
choice can be traced back to a rule in `css/style.css`, so the project
stays simple to read and to change.