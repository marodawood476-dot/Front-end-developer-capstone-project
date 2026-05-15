# 🍋 Little Lemon – Table Booking App

A React-based table reservation system built for the **Little Lemon** restaurant, developed as the final peer-reviewed capstone for the Meta Front-End Developer course.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Folder Structure](#folder-structure)
- [Getting Started](#getting-started)
- [Running the Tests](#running-the-tests)
- [Accessibility (WCAG / POUR)](#accessibility-wcag--pour)
- [Technologies Used](#technologies-used)
- [Git Workflow](#git-workflow)

---

## Project Overview

This single-page application allows customers to reserve a table at Little Lemon directly from the browser. The core deliverable is the `BookingForm` component, which collects:

| Field | Type | Validation |
|---|---|---|
| Date | Date picker | Required; cannot be in the past |
| Time | Dropdown | Required; curated time slots |
| Number of Guests | Number input | Required; 1 – 20 |
| Occasion | Dropdown | Required; Birthday, Anniversary, etc. |

---

## Features

- ✅ **Controlled form** with `useState` for every field
- ✅ **Client-side validation** with contextual error messages
- ✅ **Accessible markup** – semantic HTML, labels, ARIA attributes
- ✅ **Responsive design** – works on mobile and desktop
- ✅ **Success screen** with booking summary
- ✅ **Unit tests** covering rendering, validation, submission, and a11y

---

## Folder Structure

```
little-lemon/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── BookingForm/
│   │       ├── BookingForm.jsx        ← Main component
│   │       ├── BookingForm.css        ← Component styles
│   │       └── BookingForm.test.js    ← Unit tests (Jest + RTL)
│   ├── App.jsx
│   └── index.jsx
├── .gitignore
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm v9 or later (bundled with Node)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/little-lemon.git
cd little-lemon

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at **http://localhost:3000** in your default browser.

### Production Build

```bash
npm run build
```

The optimised output is placed in the `build/` directory.

---

## Running the Tests

```bash
# Run all tests (watch mode – re-runs on file save)
npm test

# Run once and exit (useful for CI)
npm test -- --watchAll=false
```

### Test Coverage Summary

| Suite | What is verified |
|---|---|
| **Rendering** | All four fields and the submit button are present |
| **Validation** | Errors appear for empty submit; guest-count boundaries enforced; errors clear on correction |
| **Submission** | Success screen shown; `onSubmitSuccess` callback fires with correct data; reset works |
| **Accessibility** | `aria-required`, `aria-invalid`, `aria-describedby`, `role="status"` all applied correctly |

---

## Accessibility (WCAG / POUR)

This project applies all four WCAG 2.1 principles:

| Principle | Implementation |
|---|---|
| **Perceivable** | Visible labels for every field; colour is never the sole indicator of error state; sufficient contrast ratios |
| **Operable** | Full keyboard navigation; focus is programmatically moved to the first error field on invalid submit; `:focus-visible` styles |
| **Understandable** | Descriptive error messages using natural language; `aria-describedby` links inputs to their errors; placeholder text supplements (not replaces) labels |
| **Robust** | Semantic HTML (`<form>`, `<fieldset>`, `<label>`, `<input>`, `<select>`); ARIA attributes (`aria-required`, `aria-invalid`, `aria-live`); works across modern assistive technologies |

---

## Technologies Used

- [React 18](https://react.dev/) – UI library
- [Create React App](https://create-react-app.dev/) – project scaffold
- [Jest](https://jestjs.io/) + [React Testing Library](https://testing-library.com/react) – unit testing
- CSS Custom Properties – theming without a pre-processor
- Google Fonts – Markazi Text & Karla (Little Lemon brand fonts)

---

## Git Workflow

Suggested commit stages for the peer-review submission:

```bash
git init
git add .
git commit -m "Initial CRA setup"

git add src/components/BookingForm/BookingForm.jsx \
        src/components/BookingForm/BookingForm.css
git commit -m "feat: add BookingForm component with state and validation"

git add src/components/BookingForm/BookingForm.test.js
git commit -m "test: add unit tests for BookingForm (rendering, validation, a11y)"

git add README.md
git commit -m "docs: add project README with setup and test instructions"

git remote add origin https://github.com/<your-username>/little-lemon.git
git push -u origin main
```

---

*Built with ❤️ and 🍋 for the Meta Front-End Developer Capstone.*
