# Multi-Sport Talent Lab (prototype)

The existing Talent Lab screen now supports sport-specific performance entry and an assessment for Cricket, Football, Volleyball, Kabaddi, Athletics, Hockey, Badminton, Basketball, Kho-Kho and Wrestling.

## Run locally on Windows

Open two terminals in the project folder.

**Terminal 1 — Python API**

```bat
cd ml-service
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

**Terminal 2 — React app**

```bat
npm install
npm run dev
```

Open `http://localhost:3000`, then open the Talent Lab from the existing navigation. The UI calls `http://127.0.0.1:8000` by default. To use a different API URL, set `VITE_ML_API_URL` in a frontend `.env` file and restart Vite.

## API routes

- `GET /api/health` — API status and method information.
- `GET /api/sports` — supported sports and their metric fields.
- `POST /api/assess` — returns sport-specific metric indicators, strengths and areas to review with a coach.

## Important model limitation

This is an explainable, weighted rule-based baseline, **not a trained machine-learning model**. Metric ranges and weights are illustrative. They have not been validated against representative athlete data. The score must not be used alone for selection, scholarships, sponsorship, eligibility or medical decisions. A real ML model requires consented and verified sport-specific records, consistent measurement protocols, coach-reviewed outcome labels, bias testing, and evaluation on held-out athletes. Video analysis, player-to-coach matching, team optimization, sponsorship matching and the AI assistant are not implemented by this Talent Lab update.
