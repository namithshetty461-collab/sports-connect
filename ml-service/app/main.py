"""
SPORTS CONNECT - MULTI-SPORT INTELLIGENCE API

Features:
1. Multi-sport performance assessment
2. OpenCV video processing
3. MediaPipe pose detection
4. Video motion analysis

IMPORTANT:
Performance assessment is a rule-based baseline,
not a trained or validated ML prediction.
"""

import os
import math
import tempfile
from pathlib import Path
from typing import Dict

import cv2
import mediapipe as mp

from mediapipe.tasks import python as mp_python
from mediapipe.tasks.python import vision

from fastapi import (
    FastAPI,
    HTTPException,
    UploadFile,
    File,
    Form
)

from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# =====================================================
# 1. FASTAPI CONFIGURATION
# =====================================================

app = FastAPI(
    title="Sports Connect Multi-Sport Intelligence API",
    version="0.3.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# =====================================================
# 2. MEDIAPIPE MODEL PATH
# =====================================================

POSE_MODEL_PATH = (
    Path(__file__).resolve().parent.parent
    / "models"
    / "pose_landmarker_lite.task"
)


# =====================================================
# 3. SPORTS PERFORMANCE METRICS
# =====================================================

# Format:
# key, label, ideal, cap, higher_is_better, weight

SPORTS = {

    "Cricket": [
        ("matches", "Matches played", 30, 100, True, 0.08),
        ("batting_average", "Batting average", 35, 60, True, 0.22),
        ("strike_rate", "Strike rate", 125, 180, True, 0.16),
        ("wickets", "Wickets", 20, 60, True, 0.16),
        ("economy", "Bowling economy", 6.5, 10, False, 0.18),
        ("catches", "Catches", 15, 40, True, 0.10),
        ("fitness", "Fitness score", 85, 100, True, 0.10)
    ],

    "Football": [
        ("matches", "Matches played", 25, 80, True, 0.08),
        ("goals", "Goals", 12, 35, True, 0.20),
        ("assists", "Assists", 10, 30, True, 0.16),
        ("pass_accuracy", "Pass accuracy", 82, 100, True, 0.18),
        ("successful_tackles", "Successful tackles", 30, 100, True, 0.12),
        ("sprint_speed", "Sprint speed", 28, 36, True, 0.14),
        ("fitness", "Fitness score", 85, 100, True, 0.12)
    ],

    "Volleyball": [
        ("matches", "Matches played", 20, 60, True, 0.08),
        ("successful_spikes", "Successful spikes", 40, 150, True, 0.20),
        ("blocks", "Successful blocks", 20, 80, True, 0.16),
        ("serve_accuracy", "Serve accuracy", 75, 100, True, 0.16),
        ("receive_accuracy", "Receive accuracy", 75, 100, True, 0.16),
        ("jump_height", "Jump height", 45, 85, True, 0.12),
        ("fitness", "Fitness score", 85, 100, True, 0.12)
    ],

    "Kabaddi": [
        ("matches", "Matches played", 20, 60, True, 0.08),
        ("raid_points", "Raid points", 40, 150, True, 0.20),
        ("tackle_points", "Tackle points", 25, 100, True, 0.18),
        ("successful_raids", "Successful raids", 55, 90, True, 0.16),
        ("successful_tackles", "Successful tackles", 50, 90, True, 0.16),
        ("agility", "Agility score", 80, 100, True, 0.10),
        ("fitness", "Fitness score", 85, 100, True, 0.12)
    ],

    "Athletics": [
        ("event_best", "Event performance", 80, 100, True, 0.35),
        ("personal_improvement", "Personal improvement", 5, 20, True, 0.20),
        ("consistency", "Performance consistency", 80, 100, True, 0.20),
        ("fitness", "Fitness score", 85, 100, True, 0.15),
        ("training_consistency", "Training consistency", 85, 100, True, 0.10)
    ],

    "Hockey": [
        ("matches", "Matches played", 25, 80, True, 0.08),
        ("goals", "Goals", 10, 30, True, 0.16),
        ("assists", "Assists", 8, 25, True, 0.12),
        ("successful_tackles", "Successful tackles", 25, 80, True, 0.14),
        ("pass_accuracy", "Pass accuracy", 80, 100, True, 0.16),
        ("sprint_speed", "Sprint speed", 27, 35, True, 0.16),
        ("fitness", "Fitness score", 85, 100, True, 0.18)
    ],

    "Badminton": [
        ("matches", "Matches played", 25, 80, True, 0.08),
        ("win_rate", "Win rate", 60, 90, True, 0.20),
        ("smash_accuracy", "Smash accuracy", 65, 90, True, 0.16),
        ("unforced_errors", "Unforced errors", 2, 8, False, 0.16),
        ("court_coverage", "Court coverage", 80, 100, True, 0.16),
        ("agility", "Agility score", 80, 100, True, 0.12),
        ("fitness", "Fitness score", 85, 100, True, 0.12)
    ],

    "Basketball": [
        ("matches", "Matches played", 25, 80, True, 0.08),
        ("points", "Points per game", 12, 30, True, 0.18),
        ("rebounds", "Rebounds per game", 5, 14, True, 0.12),
        ("assists", "Assists per game", 4, 12, True, 0.12),
        ("free_throw", "Free throw accuracy", 70, 95, True, 0.14),
        ("vertical_jump", "Vertical jump", 50, 90, True, 0.16),
        ("fitness", "Fitness score", 85, 100, True, 0.20)
    ],

    "Kho-Kho": [
        ("matches", "Matches played", 20, 60, True, 0.08),
        ("touch_points", "Touch points", 30, 100, True, 0.20),
        ("successful_defences", "Successful defensive plays", 20, 80, True, 0.18),
        ("sprint_speed", "Sprint speed", 27, 35, True, 0.16),
        ("agility", "Agility score", 80, 100, True, 0.18),
        ("stamina", "Stamina score", 80, 100, True, 0.20)
    ],

    "Wrestling": [
        ("matches", "Matches played", 20, 60, True, 0.08),
        ("win_rate", "Win rate", 60, 90, True, 0.20),
        ("takedowns", "Successful takedowns", 20, 70, True, 0.18),
        ("defence", "Defence success", 65, 95, True, 0.16),
        ("strength", "Strength score", 80, 100, True, 0.16),
        ("stamina", "Stamina score", 80, 100, True, 0.12),
        ("fitness", "Fitness score", 85, 100, True, 0.10)
    ]
}


# =====================================================
# 4. ASSESSMENT REQUEST
# =====================================================

class AssessmentRequest(BaseModel):

    sport: str

    age: int = Field(
        ge=8,
        le=60
    )

    metrics: Dict[str, float]


# =====================================================
# 5. PERFORMANCE SCORING
# =====================================================

def metric_score(
    value,
    ideal,
    cap,
    higher_is_better
):

    if higher_is_better:

        return max(
            0.0,
            min(100.0, value / cap * 100.0)
        )

    if value <= ideal:

        return 100.0

    if cap <= ideal:

        return 0.0

    return max(
        0.0,
        min(
            100.0,
            (cap - value) / (cap - ideal) * 100.0
        )
    )


# =====================================================
# 6. HEALTH API
# =====================================================

@app.get("/api/health")
def health():

    return {
        "status": "ok",
        "service": "multi_sport_intelligence",
        "sports": len(SPORTS),
        "pose_model_available": POSE_MODEL_PATH.exists(),
        "method": "Rule-based assessment and MediaPipe pose detection"
    }


# =====================================================
# 7. SPORTS API
# =====================================================

@app.get("/api/sports")
def list_sports():

    return {
        "sports": [
            {
                "name": name,
                "metrics": [
                    {
                        "key": metric[0],
                        "label": metric[1]
                    }
                    for metric in fields
                ]
            }
            for name, fields in SPORTS.items()
        ]
    }


# =====================================================
# 8. PLAYER PERFORMANCE ASSESSMENT
# =====================================================

@app.post("/api/assess")
def assess(request: AssessmentRequest):

    if request.sport not in SPORTS:

        raise HTTPException(
            status_code=400,
            detail="Sport is not configured."
        )

    fields = SPORTS[request.sport]

    required = {
        metric[0]
        for metric in fields
    }

    missing = sorted(
        required - request.metrics.keys()
    )

    if missing:

        raise HTTPException(
            status_code=422,
            detail={
                "message": "Missing required metrics",
                "missing": missing
            }
        )

    scores = []
    weighted_total = 0.0

    strengths = []
    development = []

    for key, label, ideal, cap, higher, weight in fields:

        value = float(request.metrics[key])

        if not math.isfinite(value) or not (0 <= value <= 10000):

            raise HTTPException(
                status_code=422,
                detail=f"Invalid value for {key}"
            )

        score = metric_score(
            value,
            ideal,
            cap,
            higher
        )

        weighted_total += score * weight

        scores.append({
            "metric": label,
            "value": value,
            "indicator": round(score)
        })

        if score >= 80:

            strengths.append(
                f"{label}: positive indicator in entered data"
            )

        elif score < 50:

            development.append(
                f"Review {label} with a coach"
            )

    overall = round(
        max(0, min(100, weighted_total))
    )

    band = (
        "Strong current indicators"
        if overall >= 75
        else "Developing indicators"
        if overall >= 50
        else "Needs more performance evidence"
    )

    if not strengths:

        strengths.append(
            "Continue recording performance data."
        )

    if not development:

        development.append(
            "Maintain consistency and track progress."
        )

    return {

        "sport": request.sport,

        "score": overall,

        "assessment": band,

        "metricScores": scores,

        "strengths": strengths,

        "developmentAreas": development,

        "method": "Sport-specific weighted rule-based assessment",

        "note": (
            "This is an experimental baseline, not a trained or "
            "validated ML prediction. Do not use it alone for "
            "selection, scholarships, sponsorship or eligibility. "
            "Qualified coaches should review results."
        )
    }


# =====================================================
# 9. VIDEO CONFIGURATION
# =====================================================

ALLOWED_VIDEO_EXTENSIONS = {
    ".mp4",
    ".mov",
    ".avi",
    ".webm"
}

MAX_VIDEO_BYTES = 100 * 1024 * 1024

MAX_SAMPLED_FRAMES = 120

SAMPLE_FPS = 2

POSE_MAX_DIMENSION = 640

MOTION_WIDTH = 320


# =====================================================
# 10. RESIZE VIDEO FRAME
# =====================================================

def resize_frame(frame, max_dimension):

    height, width = frame.shape[:2]

    scale = min(
        1.0,
        max_dimension / max(width, height)
    )

    if scale < 1.0:

        new_width = max(1, int(width * scale))

        new_height = max(1, int(height * scale))

        frame = cv2.resize(
            frame,
            (new_width, new_height),
            interpolation=cv2.INTER_AREA
        )

    return frame


# =====================================================
# 11. VIDEO ANALYSIS API
# =====================================================

@app.post("/api/video/analyze")
async def analyze_video(

    file: UploadFile = File(...),

    sport: str = Form("Other")

):

    # ---------------------------------------------
    # VALIDATE VIDEO FORMAT
    # ---------------------------------------------

    suffix = Path(
        file.filename or "video.mp4"
    ).suffix.lower()

    if suffix not in ALLOWED_VIDEO_EXTENSIONS:

        raise HTTPException(
            status_code=400,
            detail="Upload MP4, MOV, AVI or WEBM."
        )

    if not POSE_MODEL_PATH.exists():

        raise HTTPException(
            status_code=503,
            detail="MediaPipe pose model not found."
        )

    temp_path = None

    capture = None

    size = 0

    try:

        # -----------------------------------------
        # SAVE UPLOADED VIDEO
        # -----------------------------------------

        with tempfile.NamedTemporaryFile(
            delete=False,
            suffix=suffix
        ) as temp:

            temp_path = temp.name

            while True:

                chunk = await file.read(1024 * 1024)

                if not chunk:

                    break

                size += len(chunk)

                if size > MAX_VIDEO_BYTES:

                    raise HTTPException(
                        status_code=413,
                        detail="Video exceeds 100 MB."
                    )

                temp.write(chunk)

        if size == 0:

            raise HTTPException(
                status_code=400,
                detail="Uploaded video is empty."
            )

        # -----------------------------------------
        # OPEN VIDEO
        # -----------------------------------------

        capture = cv2.VideoCapture(temp_path)

        if not capture.isOpened():

            raise HTTPException(
                status_code=400,
                detail="Unable to decode video."
            )

        fps = float(
            capture.get(cv2.CAP_PROP_FPS) or 0
        )

        frame_count = int(
            capture.get(cv2.CAP_PROP_FRAME_COUNT) or 0
        )

        width = int(
            capture.get(cv2.CAP_PROP_FRAME_WIDTH) or 0
        )

        height = int(
            capture.get(cv2.CAP_PROP_FRAME_HEIGHT) or 0
        )

        duration = (
            round(frame_count / fps, 2)
            if fps > 0
            else 0
        )

        # -----------------------------------------
        # FRAME SAMPLING
        # -----------------------------------------

        step = (
            max(1, int(round(fps / SAMPLE_FPS)))
            if fps > 0
            else 1
        )

        previous = None

        motion_values = []

        brightness_values = []

        pose_frames = 0

        visibility_values = []

        sampled_frames = 0

        index = 0

        processing_limit_reached = False

        # -----------------------------------------
        # INITIALIZE MEDIAPIPE
        # -----------------------------------------

        base_options = mp_python.BaseOptions(
            model_asset_path=str(POSE_MODEL_PATH)
        )

        options = vision.PoseLandmarkerOptions(

            base_options=base_options,

            running_mode=vision.RunningMode.VIDEO,

            num_poses=2,

            min_pose_detection_confidence=0.5,

            min_pose_presence_confidence=0.5,

            min_tracking_confidence=0.5

        )

        with vision.PoseLandmarker.create_from_options(
            options
        ) as landmarker:

            last_timestamp_ms = -1

            # -------------------------------------
            # PROCESS VIDEO FRAMES
            # -------------------------------------

            while True:

                grabbed = capture.grab()

                if not grabbed:

                    break

                if index % step == 0:

                    ok, frame = capture.retrieve()

                    if not ok or frame is None:

                        index += 1

                        continue

                    # ---------------------------------
                    # MOTION ANALYSIS
                    # ---------------------------------

                    motion_frame = resize_frame(
                        frame,
                        MOTION_WIDTH
                    )

                    gray = cv2.cvtColor(
                        motion_frame,
                        cv2.COLOR_BGR2GRAY
                    )

                    brightness_values.append(
                        float(gray.mean())
                    )

                    if previous is not None:

                        delta = cv2.absdiff(
                            gray,
                            previous
                        )

                        motion_values.append(
                            float((delta > 20).mean())
                        )

                    previous = gray

                    # ---------------------------------
                    # POSE DETECTION
                    # ---------------------------------

                    pose_frame = resize_frame(
                        frame,
                        POSE_MAX_DIMENSION
                    )

                    rgb_frame = cv2.cvtColor(
                        pose_frame,
                        cv2.COLOR_BGR2RGB
                    )

                    mp_image = mp.Image(
                        image_format=mp.ImageFormat.SRGB,
                        data=rgb_frame
                    )

                    if fps > 0:

                        timestamp_ms = int(
                            index * 1000 / fps
                        )

                    else:

                        timestamp_ms = int(
                            sampled_frames * 1000 / SAMPLE_FPS
                        )

                    timestamp_ms = max(
                        timestamp_ms,
                        last_timestamp_ms + 1
                    )

                    last_timestamp_ms = timestamp_ms

                    result = landmarker.detect_for_video(
                        mp_image,
                        timestamp_ms
                    )

                    if result.pose_landmarks:

                        pose_frames += 1

                        for pose in result.pose_landmarks:

                            for landmark in pose:

                                visibility = getattr(
                                    landmark,
                                    "visibility",
                                    0.0
                                )

                                visibility_values.append(
                                    float(visibility or 0.0)
                                )

                    sampled_frames += 1

                    # Stop after frame limit

                    if sampled_frames >= MAX_SAMPLED_FRAMES:

                        processing_limit_reached = (
                            index + step < frame_count
                        )

                        break

                index += 1

        # -----------------------------------------
        # RELEASE VIDEO
        # -----------------------------------------

        capture.release()

        capture = None

        # -----------------------------------------
        # CHECK PROCESSED FRAMES
        # -----------------------------------------

        if not brightness_values:

            raise HTTPException(
                status_code=400,
                detail="No readable video frames found."
            )

        # -----------------------------------------
        # CALCULATE MOTION SCORE
        # -----------------------------------------

        motion_ratio = (

            sum(motion_values) / len(motion_values)

            if motion_values

            else 0

        )

        motion_score = int(
            round(
                max(
                    0,
                    min(
                        100,
                        motion_ratio * 180
                    )
                )
            )
        )

        if motion_score < 20:

            level = "Low"

        elif motion_score < 55:

            level = "Moderate"

        else:

            level = "High"

        # -----------------------------------------
        # CALCULATE BRIGHTNESS
        # -----------------------------------------

        average_brightness = round(

            sum(brightness_values)
            / len(brightness_values),

            1

        )

        # -----------------------------------------
        # CALCULATE POSE VISIBILITY
        # -----------------------------------------

        average_visibility = (

            round(
                sum(visibility_values)
                / len(visibility_values),

                3
            )

            if visibility_values

            else 0

        )

        # -----------------------------------------
        # OBSERVATIONS
        # -----------------------------------------

        observations = [

            f"Video duration: {duration} seconds.",

            f"Motion activity level: {level}.",

            f"Average brightness: {average_brightness}/255.",

            f"Pose detected in {pose_frames} sampled frames."

        ]

        if pose_frames == 0:

            observations.append(
                "No human body pose detected. "
                "Try a clear video showing the full body."
            )

        if processing_limit_reached:

            observations.append(
                "The 120-frame processing limit was reached. "
                "Only the beginning portion of the video was analysed."
            )

        # -----------------------------------------
        # POSE ANALYSIS
        # -----------------------------------------

        pose_analysis = {

            "model": "MediaPipe Pose Landmarker Lite",

            "pose_detected": pose_frames > 0,

            "detected_frames": pose_frames,

            "sampled_frames": sampled_frames,

            "average_landmark_visibility": average_visibility,

            "landmarks_per_detected_pose": 33

        }

        # -----------------------------------------
        # LIMITATIONS
        # -----------------------------------------

        limitations = [

            "Pose detection identifies body landmarks, not sporting skills.",

            "This version does not classify batting, bowling, kicking, jumping or other sports actions.",

            "Camera movement, lighting, clothing and multiple people can affect detection.",

            "Motion activity is not a measurement of athletic performance.",

            "A qualified coach should review the original video before selection decisions."

        ]

        # -----------------------------------------
        # FINAL RESPONSE
        # -----------------------------------------

        return {

            "filename": file.filename,

            "sport": sport,

            "duration_seconds": duration,

            "fps": round(fps, 2),

            "frame_count": frame_count,

            "resolution": {

                "width": width,

                "height": height

            },

            "motion_activity_score": motion_score,

            "average_brightness": average_brightness,

            "motion_level": level,

            "pose_analysis": pose_analysis,

            "observations": observations,

            "limitations": limitations,

            "method": (
                "Optimized OpenCV video processing and "
                "MediaPipe Pose Landmarker"
            )

        }

    except HTTPException:

        raise

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=f"Video analysis failed: {str(error)}"
        )

    finally:

        if capture is not None:

            capture.release()

        await file.close()

        if temp_path and os.path.exists(temp_path):

            os.remove(temp_path)