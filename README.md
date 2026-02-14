# HipAI - AI-Assisted Hip Positioning for X-ray Diagnostics

A production-ready SaaS web application for AI-assisted hip X-ray positioning quality analysis. Helps ensure precise leg positioning for improved diagnostic accuracy and reduced errors.

## Project Structure

```
hipai-saas/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── routes/
│   │   │   └── analyze.py
│   │   ├── services/
│   │   │   └── model_service.py
│   │   └── core/
│   │       └── config.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── services/
│   │   └── App.js
│   └── package.json
│
└── README.md
```

## Installation

### Prerequisites

- Node.js 18+
- Python 3.10+
- npm or yarn

### Backend Setup

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
```

### Frontend Setup

```bash
cd frontend
npm install
```

### Google OAuth (Required for Sign-In)

1. Copy `.env.example` to `.env` in the `frontend/` directory
2. Follow [frontend/GOOGLE_OAUTH_SETUP.md](frontend/GOOGLE_OAUTH_SETUP.md) to create Google Cloud credentials
3. Add your `VITE_GOOGLE_CLIENT_ID` to `.env`

## Run Instructions

### Start Backend

```bash
cd backend

# Windows - use venv Python directly
venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# macOS/Linux - activate venv first
source venv/bin/activate
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend runs at: http://localhost:8000  
API docs: http://localhost:8000/docs

### Start Frontend

```bash
cd frontend
npm run dev
```

Frontend runs at: http://localhost:3000

### Test the Application

1. Open http://localhost:3000 (or the port Vite assigns)
2. Click "Sign In" and use Google Sign-In (requires OAuth setup)
3. Select a hip X-ray image (JPEG/PNG), preview it, then click **Analyze**
4. View AI analysis results

## Deployment

### Deploy Backend to Render

1. Create a [Render](https://render.com) account
2. New → Web Service
3. Connect your Git repository
4. Settings:
   - **Root Directory**: `backend`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Python Version**: 3.10+
5. Add environment variable `PORT` (auto-set by Render)
6. Deploy

After deployment, copy your backend URL (e.g. `https://hipai-api.onrender.com`).

### Deploy Frontend to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Create `.env.production` in `frontend/`:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com
   ```
3. From project root:
   ```bash
   cd frontend
   npm run build
   vercel
   ```
4. Or connect via Vercel dashboard:
   - Import Git repository
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - Add Environment Variable: `VITE_API_URL` = your Render backend URL
5. Deploy

### CORS Configuration

Update `backend/app/core/config.py` to include your Vercel frontend URL in `allowed_origins`:

```python
allowed_origins: list[str] = [
    "http://localhost:3000",
    "http://localhost:5173",
    "https://your-app.vercel.app"
]
```

Or use an environment variable for production.

## Clinical Parameters

- **Obturator foramen symmetry**: Evaluated for pelvic rotation
- **Coccyx–symphysis distance**: Target 1–3 cm for optimal AP pelvis
- **Lesser trochanter size**: Target < 5 mm; larger indicates rotation

## Tech Stack

- **Frontend**: React, Tailwind CSS, Framer Motion, React Router, Axios, @react-oauth/google
- **Backend**: FastAPI, Python 3.10+
- **Design**: Slate, Teal, Blue healthcare SaaS aesthetic

## License

For clinical/educational use.
