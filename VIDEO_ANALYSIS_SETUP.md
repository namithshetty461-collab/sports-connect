# Sports Connect – Video Analysis setup

## 1. Install Python dependencies
Open a terminal in `ml-service`:

```cmd
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

## 2. Start the video analysis API
Keep this terminal open:

```cmd
uvicorn app.main:app --reload --port 8000
```

The API health check is `http://localhost:8000/api/health`.

## 3. Start the website
Open a second terminal in the project root:

```cmd
npm install
npm run dev
```

Open `http://localhost:3000`, then select **Video Analysis** in the navigation.

## What this version measures
- Video duration, frame rate, frame count and resolution.
- Average sampled-frame brightness.
- Basic frame-to-frame pixel-change activity using OpenCV.

It does not yet perform pose estimation, player tracking, technique recognition, or sport-specific skill scoring. The motion activity score is not a talent rating. Do not use it to select athletes or make sponsorship decisions. Upload only footage you have permission to process.

## Configuration
By default the frontend calls `http://localhost:8000`. To use another API host, set `VITE_ML_API_URL` in a root `.env` file, then restart Vite.
