# Placement Readiness Platform (React + Tailwind + React Router)

This is a minimal Placement Readiness Platform shell built with:

- React 18
- React Router v6
- Tailwind CSS
- lucide-react icons

## Routes

- `/` – Landing page
  - Hero section with:
    - Heading: **"Ace Your Placement"**
    - Subheading: **"Practice, assess, and prepare for your dream job"**
    - **Get Started** button that navigates to the dashboard shell.
  - Features grid (3 columns on large screens) with cards:
    - **Practice Problems** (code icon)
    - **Mock Interviews** (video icon)
    - **Track Progress** (chart icon)
  - Footer with copyright.
- `/app` – Dashboard shell
  - Sidebar navigation with icons:
    - Dashboard
    - Practice
    - Assessments
    - Resources
    - Profile
  - Header: title **"Placement Prep"** and a simple avatar placeholder.
  - Main content area renders nested routes via `<Outlet />`.
  - Nested pages:
    - `/app` (index): Dashboard placeholder
    - `/app/practice`
    - `/app/assessments`
    - `/app/resources`
    - `/app/profile`

## Styling

- Tailwind CSS with a primary color:
  - `primary: hsl(245, 58%, 51%)`
- Overall theme: indigo/purple on a dark (`bg-slate-950`) background.

## Running the app

> You need Node.js and npm installed.

From the `placement-readiness` folder:

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`) in your browser.

