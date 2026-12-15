# FocusLock — Teacher Dashboard

A responsive React dashboard inspired by the FocusLock Android project. It provides a classroom overview with student devices, attendance, and simulated focus controls.

> The dashboard uses sample data. It does not connect to Firebase or lock real devices yet.

## Features

- Start and end a sample classroom session with an elapsed timer.
- See student attendance, device status, battery, and focus scores.
- Simulate locking or unlocking one device or all devices.
- Search and filter students.
- Download a sample attendance report as a CSV file.
- Use the responsive layout on desktop and mobile devices.

## Run locally

Install Node.js, open a terminal in the project folder, and run:

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173`. Keep the terminal running while using the dashboard.

To check the production build:

```bash
npm run build
```

## Built with

- React and ReactDOM for the user interface and state.
- Vite for development and production builds.
- CSS for styling and responsive layouts.

## Project structure

- `src/App.jsx` keeps the classroom data, state, and event handlers together.
- `src/components/` contains reusable React components for icons, summary cards, the session banner, and student rows. Components receive data and actions through props.
- `src/styles.css` contains the responsive styling.

## Future improvements

Connect the dashboard to the Android app and Firebase for live attendance and device status, add authentication, and implement real device commands with proper authorization.
