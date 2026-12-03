# Mark Jun P. Etac | Student Portfolio

**Student:** Mark Jun P. Etac  **Course/Section:** ITec 138 **Instructor:** Frances James Zamora

## Description and concept summary
A simple one-page portfolio for a 3rd-year IT student. Target users: recruiters and classmates.
It shows who I am, my projects, my skills, and a contact form.

## Features
- Navigation links that jump to each section
- Project filter buttons (All / Web / Design / School)
- "Show details" button on every project card
- Contact form with checks (empty fields, email format, message length)
- Responsive layout and automatic dark mode

## Tools used
HTML5, CSS3 (plain CSS, no framework), JavaScript, React 18 with Vite, VS Code.

## How to run
1. Install Node.js (LTS).
2. In this folder run `npm install`, then `npm run dev`.
3. Open the address shown in the terminal (usually http://localhost:5173).

## Where things are
| File | What it does |
|---|---|
| `index.html` | Page shell, internal CSS, inline CSS, plain-JS Dismiss button |
| `src/styles.css` | External CSS: variables, selectors, Flexbox, Grid, media queries, dark mode |
| `src/App.jsx` | Header, About, Skills, Footer components and the main App |
| `src/Projects.jsx` | Filter buttons (useState) and the list of cards (filter, map) |
| `src/ProjectCard.jsx` | Reused card: gets props, uses useState for "Show details" |
| `src/ContactForm.jsx` | Form with useState, a for loop, and if/else validation |

## Known limitations
Sample data and placeholder images. The contact form does not send messages.

## AI-use disclosure
(Write here how you used AI, e.g. "Claude generated the starter code, which I then read, edited, and tested.")
