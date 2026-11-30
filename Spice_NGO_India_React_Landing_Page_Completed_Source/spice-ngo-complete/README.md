# Spice NGO India — Responsive React Landing Page

**SkillNexa Job ID:** `nrTcLrWbPS3SICsuXx69`  
**Assignment Ref:** `ds8ASLDJanckGEt749Ay0qLL0g72_nrTcLrWbPS3SICsuXx69`

A mobile-first React + Vite landing page for Spice NGO India. The implementation uses semantic HTML, reusable functional components, CSS Modules, accessible form controls, and the supplied local registration API.

## Features

- Responsive header with accessible mobile navigation.
- Hero section using the supplied community illustration and the approved campaign copy.
- Work cards for Learning access, Community wellbeing and Neighbourhood action.
- Impact and About sections using only the supplied statements (no invented metrics).
- Controlled registration form with full name, email, optional phone and required consent.
- Client-side validation and handling for success (`201`), invalid data (`422`), duplicate email (`409`) and connection failures.
- Visible keyboard focus, skip link, labels, status announcements and reduced-motion support.
- No analytics, tracking pixels, external form services or legacy JavaScript dependencies.

## Requirements

- Node.js 18 or later
- npm
- Python 3.9 or later (only for the supplied local API; no pip packages required)

## Run locally

Open two terminals from the project root.

**Terminal 1 — registration API**

```bash
cd local-registration-api
python server.py
```

The API listens at `http://localhost:8765`. Verify it at `http://localhost:8765/health`.

**Terminal 2 — React app**

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api/*` to the local API at `127.0.0.1:8765`.

## Build and preview

```bash
npm run build
npm run preview
```

The production static files are generated in `dist/`.

## Production deployment and registration API

The supplied API is intentionally local-only: it stores submissions in a local SQLite database, sends no email and is not a hosted production service. A static Vercel/Netlify deployment cannot reach the recruiter's/local machine's `localhost:8765`.

Before enabling real public registrations, deploy an approved HTTPS API and set `VITE_API_BASE_URL` to its origin (for example `https://api.your-domain.example`). The frontend will send requests to `${VITE_API_BASE_URL}/api/register`. The production API must implement the supplied contract and appropriate privacy, retention, abuse-prevention and CORS controls. Do not collect real personal information against the local fixture API.

For Vercel, import the repository and use:
- Framework preset: **Vite**
- Root directory: project root
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install --include=dev`

A deployment is only ready for public registration once a production API URL has been configured and tested.

## Component structure

```text
src/
  App.jsx
  main.jsx
  components/
    Header.jsx                 Header.module.css
    Hero.jsx                   Hero.module.css
    Work.jsx                   Work.module.css
    RegistrationForm.jsx       RegistrationForm.module.css
    Footer.jsx                 Footer.module.css
  styles/
    base.css
public/
  assets/
    community_hero.svg
    community_hero.png
    spice_ngo_logo.svg
    spice_ngo_logo.png
local-registration-api/
  server.py
  README_SETUP.txt
  REQUEST_FIXTURES.json
```

## Form contract

`POST /api/register` JSON body:

```json
{
  "full_name": "Asha Nair",
  "email": "asha.nair@example.test",
  "phone": "+919876543210",
  "consent": true
}
```

- `full_name`: required, 2–80 characters.
- `email`: required, valid email address.
- `phone`: optional, 10–15 digits; optional leading `+`.
- `consent`: required boolean `true`.
- `201`: success.
- `409`: duplicate email.
- `422`: server-side validation error.
- Network/other errors: retry message.

The form confirms receipt of interest only; it does not automatically enrol anyone as a volunteer. The API stores test submissions locally and does not send email.

## Quality assurance

See [`QA_TEST_CASES.csv`](./QA_TEST_CASES.csv) for the 16 acceptance tests and their current execution status. The supplied API was exercised for health, successful registration, duplicate email and invalid email responses. Browser-based viewport, keyboard, cross-browser and Lighthouse checks are not marked as passed unless actually run. See [`COMPLETION_NOTE.txt`](./COMPLETION_NOTE.txt) for current verification limits.
