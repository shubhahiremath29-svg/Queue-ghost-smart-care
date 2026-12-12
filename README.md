# QueueGhost — Multi-page hackathon prototype

## Pages
- `index.html` — Home dashboard and navigation
- `queue.html` — Live demo queue, estimates, and reset
- `doctors.html` — Eight specialties; choose one to continue to registration
- `register.html` — Patient registration and demo token generation
- `how-it-works.html` — Workflow and prototype limitations
- `styles.css` — Shared design and animated medical background
- `script.js` — Shared queue logic and animations

## Run locally
1. Extract the ZIP.
2. Open the `queueghost` folder in Visual Studio Code.
3. Install/use the Live Server extension, if available.
4. Right-click `index.html` and choose **Open with Live Server**.
5. Use the navigation links to open each section as a separate page.

You can also open `index.html` directly in a browser, but Live Server is recommended.

## Demo behavior
- Queue entries are saved in this browser using `localStorage`.
- Queue data appears on the separate Live Queue page.
- The wait estimate uses a fixed 12-minute-per-person assumption.
- Selecting urgent assessment flags a request for staff review and displays it separately at the top of this demo list. It is NOT clinical triage and must not be used to decide medical priority.
- Reset clears the demo queue in this browser.

## Important limitations
This is a front-end hackathon prototype only. It does not connect multiple devices, a hospital server, real doctor schedules, staff accounts, or clinical systems. Do not enter real patient or sensitive health information. A real deployment needs a secure backend/database, authentication and role permissions, privacy/security review, audit logs, and clinician-designed triage workflows. For an actual emergency, alert hospital staff or contact local emergency services; do not rely on this website.
