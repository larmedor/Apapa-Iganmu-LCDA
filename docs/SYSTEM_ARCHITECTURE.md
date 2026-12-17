# System Architecture

The application is a static React single-page application:

- React Router handles page navigation.
- `src/data.js` stores institutional records.
- Reusable components and page sections live in `src/App.jsx`.
- `src/index.css` provides the design system and responsive styles.
- Vite creates static deployment output in `dist/`.
