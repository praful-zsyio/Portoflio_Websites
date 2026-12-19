# Praful Sonwane — Full-Stack Portfolio (React + JSX + Vite + Python Django)

## Overview

- **Frontend (`frontend/`)**: React 18 (JavaScript / JSX) + Vite + Tailwind CSS (`tailwindcss-animate` + HSL tokens) + GSAP (`ScrollTrigger` parallax & marquee) + Framer Motion (`LoadingScreen`, scroll reveals, 3D tilt cards, route `AnimatePresence` transitions) + `hls.js` (Mux HLS background video) + `react-router-dom`:
  - **Home (`/`)**:
    1. `LoadingScreen`: `000`–`100` tabular counter (`2700ms`), `"Portfolio"` eyebrow, rotating words (`Design`, `Create`, `Inspire`), `.accent-gradient` progress bar
    2. Floating pill `Navbar`: `PS` gradient ring logo + dedicated animated pages (`Home /`, `Projects /projects`, `Work /work`, `Experience /experience`, `Creator /creator`, `Resume /resume`), shared Framer Motion active pill (`layoutId`), and `Say hi ↗` button
    3. `Hero`: Mux HLS background video, developer portrait chip (`/praful-profile.jpg`), `"COLLECTION '26"`, `Praful Sonwane`, AnimatePresence rotating roles (`Fullstack`, `Django`, `React.js`, `Data Scientist`), GSAP `power3.out` reveal, cursor depth parallax, `See Works` + `Creator` + `Reach out...`, `SCROLL` indicator
    4. `Creator & Reels` (`#creator` & `/creator`): Showcases `@tech_with_praful` and `@otc_yuvraj_sonwane` Instagram creator profiles, direct Reels tab links, `/praful-profile.jpg` Tilt3D portrait card, and verified Reel URL registry (`POST /api/creators/reels/`)
    5. `Selected Works`: 5-project alternating 3D tilt Bento grid hydrated from Django (`Employee Leave Management System`, `Cake E-Commerce Platform`, `Virtual Classroom Application`, `Beauty Parlour E-Commerce Site`, and `Prime Staffing Services` with live URL `https://primestaffingservice.com` and GitHub link)
    6. `Experience` (`Recent roles`): `Founder — Zsyio Technology (Oct 2025 – Present)` plus 4 internship pills (`Evostra Venture`, `Young Decade IT Solutions`, `Signimus Tech`, `CodeAlpha`) with smooth Framer Motion height accordions and continuous monthly experience counting (`experience_counter.py` & `experienceCounter.js`)
    7. `Explorations` (`Technical playground`): GSAP `ScrollTrigger` pinned center + 2-column parallax skill domain tiles with animated lightbox
    8. `Stats` & `Contact / Footer`: Count-up odometer metrics (`total_experience_months`, `5+` projects, `8.07` GPA), flipped HLS video, GSAP `"BUILDING THE FUTURE • "` marquee, email/call-booking CTA, and pulsing availability badge
  - **Creator (`/creator`)**: Dedicated Instagram Creator showcase (`@tech_with_praful` & `@otc_yuvraj_sonwane`) with channel filter, verified Reel URL registry, and direct profile/Reels links
  - **Projects (`/projects`)**: Dedicated Featured Case Studies & Deployments showcase + stack pillars
  - **Work (`/work`)**: Filterable projects showcase (`GET /api/projects/?tech=`) + **AI Studio** (`AI Project Creator (Use My Projects)` using `POST /api/projects/ai-create/` + `AI Recruiter Assistant` using `POST /api/projects/ai-assistant/` + `DELETE /api/projects/<slug>/`)
  - **Experience (`/experience`)**: Dedicated Internships Timeline, Stats counter & Technical Playground showcase
  - **Resume (`/resume`)**: Complete resume details + `/api/resume/?download=1` PDF download
- **Backend (`backend/`)**: Python Django 5.2 + Django REST Framework API (`Profile`, `Experience`, `Project`, `SkillCategory`, `Education`, `ContactInquiry`, AI Studio endpoints, WhiteNoise static serving, `dj-database-url`, and PDF resume serving).

## Quick Start (Local Development)

### 1. Start the Django Backend (`127.0.0.1:8000`)

```powershell
cd backend
.\venv\Scripts\python.exe manage.py migrate
.\venv\Scripts\python.exe manage.py seed_portfolio
.\venv\Scripts\python.exe manage.py runserver 127.0.0.1:8000
```

### 2. Start the React + Vite Frontend (`http://localhost:5173/`)

```powershell
cd frontend
npm install
npm run dev
```

Vite reads `VITE_BACKEND_URL` and `VITE_API_BASE_URL` from `frontend/.env` and proxies `/api` requests to `http://127.0.0.1:8000` in development (`frontend/vite.config.js`), while Django reads `backend/.env` via `python-dotenv` (`FRONTEND_URL`, `DJANGO_CORS_ALLOWED_ORIGINS`, `DJANGO_SECRET_KEY`, `DJANGO_DEBUG`). Both `.env` files are excluded by `.gitignore`.

## Render Deployment

The repository includes `render.yaml`, root `Procfile`, `backend/Procfile`, and `backend/build.sh`:

- **Backend Web Service (`praful-portfolio-api`)**:
  - **Root Directory**: `backend`
  - **Build Command**: `bash build.sh` (`pip install -r requirements.txt`, `collectstatic --no-input`, `migrate --no-input`, `seed_portfolio`)
  - **Start Command**: `gunicorn config.wsgi:application --bind 0.0.0.0:$PORT --workers 2 --threads 4 --timeout 120` (do **not** pass `--chdir backend` when Root Directory is `backend`; root `Procfile` uses `sh -c 'if [ -d backend ]; then cd backend; fi; exec gunicorn config.wsgi:application --bind 0.0.0.0:$PORT --workers 2 --threads 4 --timeout 120'`)
  - **Health Check Path**: `/api/health/`
  - **Environment Variables**: `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=False`, `FRONTEND_URL=https://praful-portfolio-web.onrender.com`, `DJANGO_CORS_ALLOW_ALL=True` (or `DJANGO_CORS_ALLOWED_ORIGINS`), and optional `DATABASE_URL`
- **Frontend Static Site (`praful-portfolio-web`)**:
  - **Root Directory**: `frontend`
  - **Build Command**: `npm install && npm run build`
  - **Publish Directory**: `dist`
  - **Environment Variables**: `VITE_BACKEND_URL=https://portoflio-websites-4.onrender.com`, `VITE_API_BASE_URL=https://portoflio-websites-4.onrender.com/api`

## Vercel Deployment (Frontend)

The frontend includes `frontend/vercel.json` for SPA route rewrites and defaults to `https://portoflio-websites-4.onrender.com/api` in production builds:

```powershell
cd frontend
npx vercel --prod
```

In Vercel Dashboard (if connecting GitHub directly):
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variables**: `VITE_BACKEND_URL=https://portoflio-websites-4.onrender.com`, `VITE_API_BASE_URL=https://portoflio-websites-4.onrender.com/api`

## Verification

Backend:
```powershell
cd backend
.\venv\Scripts\ruff.exe check .
.\venv\Scripts\pytest.exe -v
```

Frontend:
```powershell
cd frontend
npm test
npm run build
```
