# Medisphere — Frontend (Vanilla HTML/CSS/JS)

## Overview

A zero-dependency, module-based frontend that talks to the Medisphere Flask REST API. No build step required — open the files directly in a browser (with a local server for ES modules).

## Quick start

```bash
cd medisphere-frontend

# Option 1: Python (simplest)
python -m http.server 3000

# Option 2: Node.js
npx serve . -p 3000

# Option 3: VS Code Live Server extension
# Right-click index.html → Open with Live Server
```

Then open **http://localhost:3000** in your browser.

> ⚠️ The backend must be running on **http://localhost:5000** before using the app.

## Project structure

```
medisphere-frontend/
├── index.html                  # Landing / home page
├── src/
│   ├── services/
│   │   └── api.js              # All API calls (fetch wrapper + endpoints)
│   ├── pages/
│   │   ├── login.html          # Login form
│   │   ├── register.html       # Registration form
│   │   ├── dashboard.html      # Main dashboard after login
│   │   ├── diagnosis.html      # AI symptom diagnosis
│   │   ├── medicines.html      # Medicine search
│   │   ├── hospitals.html      # Hospital locator
│   │   └── profile.html        # User profile editor
│   └── assets/
│       ├── css/
│       │   └── main.css        # Full design system (theme, components)
│       └── js/
│           └── main.js         # Shared utilities
```

## Design system

| Token          | Value      | Usage               |
|----------------|------------|---------------------|
| `--navy`       | `#0b1628`  | Page background     |
| `--navy-2`     | `#112240`  | Card background     |
| `--teal`       | `#00d4aa`  | Primary accent      |
| `--muted`      | `#8898b3`  | Subtitle/meta text  |
| Font display   | Syne       | Headings, nav       |
| Font body      | DM Sans    | Body text, inputs   |

## API integration

All calls go through `src/services/api.js`. Session cookies are sent automatically (`credentials: 'include'`). The backend must set `SESSION_COOKIE_SAMESITE=None` (already configured in `config.py`).

Example usage on any page:
```js
import { authAPI, diagnosisAPI } from '../services/api.js';

const user = await authAPI.me();         // GET /api/auth/me
const result = await diagnosisAPI.diagnose(['Cough', 'Fever']);
```

## Pages

| Page             | Route               | Auth required |
|------------------|---------------------|---------------|
| Landing          | `/index.html`       | No            |
| Login            | `/src/pages/login.html`    | No     |
| Register         | `/src/pages/register.html` | No     |
| Dashboard        | `/src/pages/dashboard.html`| Yes    |
| AI Diagnosis     | `/src/pages/diagnosis.html`| Yes    |
| Medicines        | `/src/pages/medicines.html`| Yes    |
| Hospital Locator | `/src/pages/hospitals.html`| Yes    |
| Profile          | `/src/pages/profile.html`  | Yes    |
