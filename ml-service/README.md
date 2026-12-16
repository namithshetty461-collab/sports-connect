# Sports Connect Cricket ML service

## Run locally
```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
API health: http://127.0.0.1:8000/api/health

The initial Random Forest is a wiring/demo prototype trained on generated synthetic data. It is NOT a validated talent predictor. Replace synthetic data and the target definition with consented, verified cricket statistics and coach-reviewed outcomes; evaluate on held-out players before using results operationally.

## Video activity analysis (experimental)

Install the updated requirements and start the API:

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

The web app exposes **Video Analysis** in the top navigation. It sends a selected MP4/MOV/AVI/WEBM file to `POST /api/video/analyze` (100 MB maximum). The API samples frames with OpenCV and reports basic frame-difference motion activity, brightness, duration, FPS, and resolution. Uploaded temporary files are deleted after processing.

This is not player pose estimation, technique recognition, performance prediction, or a trained ML model. Camera movement and other activity in the frame can affect the motion indicator. Obtain consent before uploading identifiable people and do not use this output for selection decisions.
