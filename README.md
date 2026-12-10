# MindMetric — Student Wellbeing Predictor

A full-stack ML demo. The existing FastAPI backend loads a saved scikit-learn
pipeline and returns a **0–10 mental health score** from 12 student lifestyle
inputs. The new React frontend provides a responsive landing page and prediction
form, and talks to the **existing, unmodified** `POST /predict` endpoint.

> This is a statistical estimate for educational use, not a diagnosis or
> medical advice.

---

## Live Deployment

- Frontend: https://mental-health-predictor-x48e.vercel.app
- Backend API: https://mental-health-predictor-1-ors2.onrender.com
- API Documentation: https://mental-health-predictor-1-ors2.onrender.com/docs

## 1. Project structure

```text
MLPROJECT/
├── backend/
│   ├── main.py                      # Existing FastAPI app (unchanged)
│   ├── Menatl_Health_Model.pkl      # Existing saved pipeline (unchanged)
│   └── requirements.txt             # Dependencies completed and pinned
│
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── robots.txt
│   ├── src/
│   │   ├── assets/
│   │   │   └── contour.svg
│   │   ├── components/
│   │   │   ├── form/
│   │   │   │   ├── DailyHoursMeter.jsx
│   │   │   │   ├── Field.jsx
│   │   │   │   ├── NumberField.jsx
│   │   │   │   ├── PredictionForm.jsx
│   │   │   │   ├── ResultPanel.jsx
│   │   │   │   ├── SegmentedControl.jsx
│   │   │   │   ├── SelectField.jsx
│   │   │   │   └── SliderField.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Logo.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ScoreGauge.jsx
│   │   │   └── SectionHeading.jsx
│   │   ├── lib/
│   │   │   ├── constants.js
│   │   │   ├── score.js
│   │   │   └── validation.js
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── NotFound.jsx
│   │   │   └── Predict.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── ml/
│   ├── P1.ipynb
│   └── Student Social Media And Mental Health Impact.csv
│
├── docs/
│   └── ML Project.html              # Existing build blueprint
│
├── venv/                             # Existing envs, left untouched
├── venv313/                          # (ignored by Git)
├── .gitignore
└── README.md
```

### Why the `.pkl` sits next to `main.py`

`main.py` loads the model with the relative path
`joblib.load("Menatl_Health_Model.pkl")`. Moving the file into
`backend/model/` would require editing backend code, which was explicitly out
of scope. The model therefore stays beside `main.py`, and uvicorn must be
started **from the `backend/` directory**. The original filename (including its
spelling) is preserved for the same reason.

---

## 2. What was preserved

The ML model and prediction logic were **not retrained, edited, or rewritten**.

| File | SHA-256 |
| --- | --- |
| `backend/Menatl_Health_Model.pkl` | `8A74A5D40787B4F895222CF240A4A8AEEEC4B5EEB2E7AF8C6D07DD799FCE205A` |

The pickle hash is unchanged from the original project.

`backend/main.py` was reorganized without edits, then changed **only** to add
`CORSMiddleware` (imports, `load_dotenv`, and one `app.add_middleware(...)`
block at the top of the file — see section 6). Nothing below the model load was
touched.

- Endpoints are unchanged: `GET /` and `POST /predict`.
- `StudentData` and `PredictionResponse` schemas are unchanged.
- Request validation and error messages are unchanged.
- No preprocessing or prediction logic exists in the frontend.
- `requirements.txt` was moved and completed with the runtime libraries that
  were already installed in the working environment (`pandas`, `scikit-learn`,
  `numpy`, `python-dotenv`) and pinned to the tested versions.
- `venv/` and `venv313/` were left in place because moving them can break the
  interpreters; both are ignored by Git.

---

## 3. Existing API contract

### `GET /`

```json
{ "hello": "world" }
```

### `POST /predict`

Request — all fields required, exactly this shape:

```json
{
  "Age": 21,
  "Gender": "Male",
  "Country": "India",
  "Academic_Level": "Undergraduate",
  "Most_Used_Platform": "Instagram",
  "Purpose_Of_Use": "Entertainment",
  "Avg_Daily_Usage_Hours": 4.0,
  "Daily_Unlocks": 134,
  "Study_Hours": 4.5,
  "Physical_Activity_Hours": 2.2,
  "Sleep_Hours_Per_Night": 6.7,
  "Stress_Level": "Medium"
}
```

Response:

```json
{ "predicted_mental_health_score": 6.41 }
```

The backend also returns `422` when:

- the sum of screen time, study, activity, and sleep exceeds 24 hours, or
- screen time is greater than zero while daily unlocks is zero.

Field ranges are enforced by Pydantic: `Age` 10–100, hours 0–24, and
`Daily_Unlocks` ≥ 0.

---

## 4. Run the project

### Prerequisites

- Python 3.11+ (tested with Python 3.13.7)
- Node.js 20.19+ (tested with Node 24) and npm

### Backend — start from `backend/`

Using the existing environment (`venv313` already contains the dependencies):

```powershell
cd backend
..\venv313\Scripts\python.exe -m uvicorn main:app --reload --port 8000
```

Or create a fresh environment:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

macOS/Linux equivalent:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Verify:

- API root: <http://127.0.0.1:8000/>
- Interactive docs: <http://127.0.0.1:8000/docs>

### Frontend — second terminal

```powershell
cd frontend
npm install
npm run dev
```

Open <http://localhost:5173>.

The Vite dev server proxies `/api/*` to `http://127.0.0.1:8000`, so the browser
sees a single origin. The backend also allows `http://localhost:5173` directly
through CORS, so you can call it without the proxy if you prefer.

### Production build locally

```powershell
cd frontend
npm run build
npm run preview
```

Open <http://localhost:4173>. The preview server uses the same `/api` proxy.

---

## 5. Frontend implementation

- **React 18 + JavaScript (`.jsx` only)** with Vite 8.
- **Tailwind CSS 3.4** for all styling; no Bootstrap or other CSS framework.
- **Axios** for HTTP; a single service module (`src/services/api.js`) owns the
  base URL, timeout, request and error normalization.
- **React Router** with three routes: `/` (landing), `/predict` (estimator),
  and a 404 page.

### Landing page

- Hero with a sample 6.4/10 report card and a visual score gauge.
- Product stats, a three-step "how it works" section, a feature breakdown of
  the 12 model inputs, and a real request/response example.
- Clear non-diagnosis disclaimer and call-to-action.
- Sticky responsive navigation with a mobile menu and a footer.

### Prediction form

- Grouped into four steps: About you, Digital habits, Daily rhythm, Stress.
- Selects, segmented controls, number inputs, and range sliders with live
  values.
- A live "daily hours budget" meter shows the sum of screen time, study,
  activity, and sleep, and warns above 24 hours.
- Client validation mirrors the documented backend constraints for a better
  experience. The backend still validates every request and remains the source
  of truth.
- Sample profile is pre-filled, with a reset button.
- States handled:
  - loading spinner and skeleton while waiting;
  - inline field errors and an error summary for invalid input;
  - API errors parsed from FastAPI's `422 detail`, 5xx, timeouts, and network
    failures, with a retry action;
  - success card with animated gauge, score band, daily total, sleep, and
    timestamp.
- Score bands are presentation only (`Under strain`, `Mixed signals`,
  `Steady ground`, `Thriving`) and include a non-clinical explanation.

### Backend integration

- `POST {VITE_API_BASE_URL || "/api"}/predict`, body built by
  `toPredictionPayload()` using the exact backend keys and numeric types.
- Response is read only from `predicted_mental_health_score`.
- No new prediction endpoint and no ML logic in the client.
- The request/response example on the landing page matches the payloads used
  against the running backend during testing.

### Accessibility and responsive design

- Semantic landmarks, labels, `aria-invalid`, `aria-describedby`, live regions
  for results/errors, focus rings, a skip link, and reduced-motion support.
- Lighthouse (local dev server): **Accessibility 100, Best Practices 100,
  SEO 100** on the landing page after contrast tuning.
- Verified layouts at mobile (430 px), tablet (912 px), and desktop (1280 px).

---

## 6. Environment configuration

### Backend — `backend/.env`

```env
# Browser origins allowed to call the API (comma-separated, no trailing slash)
ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173

# Only true when the app uses cookies / credential-based auth
CORS_ALLOW_CREDENTIALS=false
```

To allow a deployed frontend, add its exact origin:

```env
ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173,https://mindmetric.vercel.app
```

- `main.py` calls `load_dotenv(Path(__file__).with_name(".env"))`, so the file
  is read from `backend/` regardless of where the process is started.
- Real environment variables take precedence over `backend/.env`, so values set
  in a host dashboard override the file.
- A copied starting point lives at `backend/.env.example`. `.env` is gitignored.
- Values are trimmed and trailing slashes removed, so `https://app.com/` is
  accepted.
- **Never use `*` in production.** The app uses an explicit allow-list and the
  browser will reject any origin not listed.

CORS is added by a single `app.add_middleware(CORSMiddleware, ...)` call in
`main.py`:

| Setting | Value |
| --- | --- |
| `allow_origins` | `ALLOWED_ORIGINS` (defaults: `localhost:5173`, `127.0.0.1:5173`) |
| `allow_methods` | `GET, POST, PUT, PATCH, DELETE, OPTIONS` |
| `allow_headers` | `Authorization, Content-Type, Accept, Origin, X-Requested-With` |
| `allow_credentials` | `CORS_ALLOW_CREDENTIALS`, default `false` (no cookie auth here) |

### Frontend — `frontend/.env`

| File | Tracked in Git | Purpose |
| --- | --- | --- |
| `frontend/.env.example` | yes | Template with placeholders and notes |
| `frontend/.env` | **no** (gitignored) | Production backend origin (Render) |
| `frontend/.env.development` | **no** (gitignored) | Empty value, so local dev uses the proxy |

`frontend/.env`:

```env
VITE_API_BASE_URL=https://mental-health-predictor-1-ors2.onrender.com
```

`frontend/.env.development`:

```env
VITE_API_BASE_URL=
```

Vite loads `.env` for every mode, then the mode-specific file on top.
`.env.development` therefore wins during `npm run dev`, and an empty value
falls back to `/api`, which is proxied to `http://127.0.0.1:8000`. The
production build (`npm run build`, `npm run preview`) uses `.env` and calls the
Render backend directly.

- Only variables prefixed with `VITE_` are exposed to the browser. A plain
  `API_URL` would be ignored by Vite, which is why the name is
  `VITE_API_BASE_URL`.
- **This value is not a secret.** Vite inlines it into the public JS bundle at
  build time. Gitignoring `.env` keeps the URL out of the repository, but it
  remains visible in the browser's network tab. Never put credentials in a
  `VITE_*` variable.
- A production build with no `VITE_API_BASE_URL` logs a console warning, because
  the static host has no `/api` proxy.

---

## 6a. Deployment

### Backend — Render

`render.yaml` at the repo root describes the service (Python runtime, root
directory `backend`, `uvicorn` start command). Create it under
**New → Blueprint**, or configure a Web Service manually with those same
values. Set `ALLOWED_ORIGINS` to the frontend's deployed origin.

### Frontend — Vercel

1. **New Project** → import the GitHub repo.
2. **Root Directory:** `frontend` (the repo root has no `package.json`).
3. Framework preset: **Vite** · Build: `npm run build` · Output: `dist`.
4. **Environment Variable** (Production + Preview):
   `VITE_API_BASE_URL = https://mental-health-predictor-1-ors2.onrender.com`
   This is required on the host because `.env` is gitignored and never
   uploaded.
5. Deploy, then copy the resulting `https://<project>.vercel.app` origin into
   the backend's `ALLOWED_ORIGINS` and redeploy/restart the Render service.

`frontend/vercel.json` adds an SPA rewrite so refreshing `/predict` serves
`index.html` instead of a 404. Netlify/Cloudflare Pages equivalents are a
`/* → /index.html` 200 rewrite plus the same build settings.

---

## 7. Files created / moved

**Moved (content unchanged unless noted):**

| From | To |
| --- | --- |
| `main.py` | `backend/main.py` |
| `Menatl_Health_Model.pkl` | `backend/Menatl_Health_Model.pkl` |
| `requirements.txt` | `backend/requirements.txt` (dependencies completed and pinned) |
| `P1.ipynb` | `ml/P1.ipynb` |
| `Student Social Media And Mental Health Impact.csv` | `ml/Student Social Media And Mental Health Impact.csv` |
| `ML Project.html` | `docs/ML Project.html` |
| `__pycache__/` | Removed (generated bytecode only) |

**Created:** the entire `frontend/` app, `README.md`, `.gitignore`, and
`frontend/public/robots.txt`.

The notebook still loads the CSV by filename, so run it with `ml/` as the
working directory if you re-execute it.

---

## 8. Verification performed

- `GET /` → `{"hello":"world"}`.
- `POST /predict` with the sample body → HTTP 200 and a numeric score.
- Invalid totals / missing unlocks → HTTP 422; the UI shows the server message.
- Frontend in the browser: valid submit returned **7.1/10**; result panel,
  loading, validation, and timeout error states all rendered.
- `npm run build` completes successfully.
- `npm run preview`: `/`, `/predict` (SPA fallback), and proxied
  `POST /api/predict` all return HTTP 200.
- `npm audit`: 0 vulnerabilities.

---

## 9. Remaining notes

- The backend's model file path is relative to the process working directory,
  so always start uvicorn from `backend/` (the commands above do this).
- No authentication, database, or profile storage is involved; predictions are
  ephemeral.
- Cold starts on free hosting can take 30–50 seconds. The client waits up to 30
  seconds and shows a helpful timeout message.
- If the backend input schema or categorical options change, update
  `frontend/src/lib/constants.js` and the validation ranges accordingly.
