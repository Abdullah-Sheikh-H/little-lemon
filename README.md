# Little Lemon — Reserve a Table

A React web app for the Little Lemon restaurant that lets customers browse the
homepage and book a table online. Built with **Create React App** as the
capstone project for the Meta Front-End Developer Professional Certificate.

## Features

- Semantic HTML structure (`header`, `nav`, `main`, `footer`, landmark
  headings) for screen-reader-friendly navigation
- Accessible booking form: labeled fields, `aria-invalid` /
  `aria-describedby` error wiring, keyboard-visible focus states
- Client-side form validation with inline, specific error messages (date in
  the past, missing fields, guest count out of range)
- Available reservation times are lifted into a `useReducer` in `Main`
  (`initializeTimes` / `updateTimes`) and re-fetched whenever the date
  changes, mirroring the official course API contract
  (`fetchAPI(date)` / `submitAPI(formData)`)
- Client-side routing with `react-router-dom` (Home, Booking, Booking
  confirmed, 404)
- Responsive layout, from mobile nav menu to desktop grid sections
- Unit tests for the booking form and the reducer functions

## Project structure

```
public/
  index.html
  manifest.json
src/
  api.js                 # fetchAPI / submitAPI (mock booking API)
  reducers.js             # initializeTimes / updateTimes reducer functions
  App.js                    # Root component: Header, Main, Footer
  index.js                  # React DOM entry point + router
  index.css                 # Design tokens & responsive styles
  setupTests.js              # jest-dom matchers (auto-loaded by CRA)
  components/
    Header.js, Nav.js, Footer.js
    Hero.js, Specials.js, Testimonials.js, About.js
    Main.js                # Owns the availableTimes reducer + submitForm
    BookingForm.js          # Controlled form + validation
    ConfirmedBooking.js
  pages/
    Home.js, BookingPage.js, NotFound.js
  __tests__/
    BookingForm.test.js
    reducers.test.js
```

## Getting started

**Requirements:** Node.js 18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm start
```

The app opens automatically at `http://localhost:3000`.

### Running tests

```bash
npm test
```

`react-scripts test` runs Jest in watch mode by default; press `a` to run the
full suite, or run non-interactively with `CI=true npm test`. Coverage:

- `BookingForm` renders its static labels and submit button
- `BookingForm` blocks submission and shows errors when required fields are
  missing
- `BookingForm` calls `submitForm` with the entered data once all fields are
  valid
- `initializeTimes` returns the times provided by the API
- `updateTimes` returns updated times for a newly selected date, and leaves
  state untouched for an unrecognized action

### Building for production

```bash
npm run build
```

Output is written to `build/`.

## Notes on the booking API

`src/api.js` is a self-contained mock of the official course API
(`fetchAPI(date)` / `submitAPI(formData)`), seeded so the same date always
returns the same set of times. If you have the official `api.js` script
provided in the course, drop it into `public/` and reference it as a global
script in `public/index.html`, then swap the imports in `reducers.js` /
`Main.js` for `window.fetchAPI` / `window.submitAPI` instead.

## Accessibility

- All form inputs have associated `<label>` elements
- Required fields are marked with `aria-required`, and validation errors are
  linked via `aria-describedby` and announced with `role="alert"`
- The submit button's accessible name comes from its own visible text
  ("Make Your reservation"). The course's ARIA exercise suggests adding
  `aria-label="On Click"` as a generic example of the attribute's syntax —
  but applying it to this button would override its accessible name for
  screen-reader users, replacing "Make Your reservation" with "On Click".
  That trades a11y quality for literally matching the example, so it's left
  out here; `aria-label` is still demonstrated in `Header.js`
  (`aria-label="Little Lemon home"`) and `Nav.js` (open/close menu button).
- Focus is visibly indicated on all interactive elements
- `prefers-reduced-motion` is respected
