# FocusLock — Teacher Dashboard

A responsive React dashboard that extends the **FocusLock** product idea into a teacher-facing web control centre. The original project is an Android app: teachers connect to student devices through Wi‑Fi Direct, lock devices to reduce distractions, and record attendance in Firebase. This dashboard makes that classroom state easy for a teacher to understand at a glance.

> This front end uses realistic local mock data. It does not lock a real device yet; the action buttons update React state so the interaction can be demonstrated safely in an interview.

## What the dashboard demonstrates

- A sample classroom session with a working elapsed timer and course context.
- Session KPI cards: attendance, connected devices, average focus score, and locked-device count.
- Per-student device visibility: device model, battery, signal, attendance, focus score, and lock state.
- Teacher controls to lock/unlock one device or every connected device.
- Search and filters for classroom triage.
- Sample attendance and weekly-focus visual summaries, plus a downloadable CSV report.
- Responsive layouts for laptop, tablet, and mobile screens.

## Run locally

```bash
npm install
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`). Keep the terminal open while using the dashboard. If installation fails in OneDrive, copy the project to a normal local folder and try again. For a production check run:

```bash
npm run build
```

## How to explain it in an interview

### 30-second project pitch

“FocusLock is a classroom focus-management project. The Android app uses Wi‑Fi Direct for teacher and student device communication and Firebase for attendance. This React dashboard is a prototype of a teacher’s control centre: it displays sample students, lets the teacher simulate device locking, and exports an attendance report. The next step is connecting it to the Android app and Firebase for real data.”

### Problem → solution → value

| Interview point | Explanation |
| --- | --- |
| Problem | A teacher cannot manually check attendance, device connection, and classroom attention for every student while teaching. |
| Solution | The prototype groups sample data into a session, KPI cards, student table, and simulated device controls. |
| Value | With real data connected, a teacher could notice attendance, weak connections, low battery, or focus issues and act on them. |

### React architecture

`src/main.jsx` mounts the app using `createRoot`. `src/App.jsx` contains the dashboard UI and its small interaction state. `src/styles.css` contains responsive, component-oriented CSS.

The most important state is kept in `App`:

- `studentList`: the source of truth for each student's lock state and telemetry.
- `sessionLive`: controls whether lock controls are active.
- `query` and `filter`: control which students are visible in the table.
- `seconds`: stores the elapsed time. `useEffect` starts an interval while the session is running and cleans it up when it stops.
- `showGuide`: controls whether the small teacher guide is visible.

For example, **Lock all devices** maps over `studentList` and returns a new immutable list with every `lock` property set to `Locked`. React receives the new state and updates the displayed lock labels and count.

### A beginner-friendly way to understand the flow

1. `students` is an array of sample objects. Each object has a name, device, attendance and lock state.
2. `useState` gives React a value and a function to update it. For example, `studentList` contains the current student data and `setStudentList` changes it.
3. A button's `onClick` calls a function. `toggleStudentLock` uses `map` to create a new array, changing only the selected student.
4. React re-renders the screen from the new state. The lock label and locked-device count update together.
5. `filter` creates the list shown in the table from the search text and selected filter. `map` turns that list into rows.
6. `downloadReport` converts the same student data to CSV, then asks the browser to download it.

Try this in the demo: unlock one student, check the device count, use the search box, clear it with **Show all students**, and download the attendance CSV. Ending a session unlocks the sample devices and disables the controls until a new session starts. Refreshing the browser resets the sample data and timer because no database is connected.

### How it would connect to the original Android app

The dashboard is intentionally a front end prototype. In production I would replace the local array with a real-time data layer:

1. Android devices publish connection, battery, attendance, and lock-status events to Firebase Realtime Database or Firestore.
2. The React dashboard subscribes to the active class session, so the table updates without a refresh.
3. A teacher presses **Lock all**; the dashboard writes a command to a protected session node or calls a Cloud Function.
4. The Android app receives that command through Firebase Cloud Messaging (or a Wi‑Fi Direct gateway) and acknowledges completion.
5. Firebase security rules and role-based authentication ensure only the assigned teacher can control that session.

### Design decisions worth calling out

- **Session-first hierarchy:** the dark banner tells the teacher what is live before showing detailed data.
- **Progressive detail:** KPI cards answer “is the class okay?”; the table answers “which student needs action?”.
- **Status is never colour alone:** labels such as Locked/Unlocked accompany the coloured dot.
- **Responsive without a UI framework:** CSS grid shifts from a two-column desktop view to a one-column mobile view, while the wide data table can scroll horizontally on small screens.
- **No chart dependency:** the weekly activity chart uses CSS bars, keeping the demo lightweight and making the visual logic easy to discuss.

### Likely interview questions

**Why React?** React is a good fit for an operations dashboard because small incoming state changes can update a specific row, badge, or metric without rebuilding the whole page. Components also make the interface easy to split into reusable units as the product grows.

**How do you make it real time?** I would use a Firebase listener scoped to the active class session. On every snapshot I would normalise the device records into React state; the UI already renders from a single `studentList` source of truth.

**How do you avoid unauthorised locking?** Firebase Authentication identifies the user, backend rules verify the teacher owns the active session, and commands should be recorded with an audit trail. The client UI is never the security boundary.

**What would you improve next?** Extract the panel and table into components, replace mock data with typed API services, add loading/error/empty states, introduce command acknowledgement and retries, and add automated component tests.

## Technology choices

- React 19 and ReactDOM for the UI and state-driven interactions.
- Vite for the development server and production bundle.
- Plain CSS for a small, dependency-light, responsive prototype.

