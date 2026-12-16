import React, { useEffect, useState } from 'react';

import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Film,
  Loader2,
  Upload,
  Video
} from 'lucide-react';


interface Analysis {
  filename: string;
  sport: string;
  duration_seconds: number;
  fps: number;
  frame_count: number;

  resolution: {
    width: number;
    height: number;
  };

  motion_activity_score: number;
  average_brightness: number;
  motion_level: string;

  pose_analysis: {
    model: string;
    pose_detected: boolean;
    detected_frames: number;
    sampled_frames: number;
    average_landmark_visibility: number;
    landmarks_per_detected_pose: number;
  };

  observations: string[];
  limitations: string[];
  method: string;
}


// Supported sports
const SPORTS = [
  'Cricket',
  'Football',
  'Volleyball',
  'Kabaddi',
  'Athletics',
  'Hockey',
  'Badminton',
  'Basketball',
  'Kho-Kho',
  'Wrestling',
  'Other'
];


// Correct ML backend address
const API_BASE = 'http://127.0.0.1:8000';

const MAX_VIDEO_BYTES = 100 * 1024 * 1024;


export const VideoAnalysis: React.FC = () => {

  const [sport, setSport] = useState('Cricket');

  const [video, setVideo] = useState<File | null>(null);

  const [previewUrl, setPreviewUrl] = useState('');

  const [busy, setBusy] = useState(false);

  const [error, setError] = useState('');

  const [result, setResult] = useState<Analysis | null>(null);


  // Create and clean up video preview URL
  useEffect(() => {

    if (!video) {
      setPreviewUrl('');
      return;
    }

    const url = URL.createObjectURL(video);

    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };

  }, [video]);


  // Handle video selection
  const handleVideoChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

    const selectedVideo = event.target.files?.[0] || null;

    setResult(null);
    setError('');

    if (!selectedVideo) {
      setVideo(null);
      return;
    }

    if (selectedVideo.size > MAX_VIDEO_BYTES) {

      setError('Video size must be below 100 MB.');

      setVideo(null);

      event.target.value = '';

      return;
    }

    setVideo(selectedVideo);
  };


  // Send video to FastAPI backend
  const submit = async () => {

    if (!video) {

      setError('Please select a sports video first.');

      return;
    }

    setBusy(true);

    setError('');

    setResult(null);


    const body = new FormData();

    body.append('file', video);

    body.append('sport', sport);


    try {

      const response = await fetch(
        `${API_BASE}/api/video/analyze`,
        {
          method: 'POST',
          body: body
        }
      );


      let data: any = {};

      try {
        data = await response.json();
      } catch {
        throw new Error(
          'The backend returned an invalid response.'
        );
      }


      if (!response.ok) {

        const detail = data.detail;

        throw new Error(
          typeof detail === 'string'
            ? detail
            : detail
              ? JSON.stringify(detail)
              : 'Video analysis failed.'
        );
      }


      setResult(data as Analysis);

    } catch (e) {

      if (e instanceof TypeError) {

        setError(
          'Cannot connect to the ML backend. ' +
          'Make sure FastAPI is running at http://127.0.0.1:8000.'
        );

      } else {

        setError(
          e instanceof Error
            ? e.message
            : 'Something went wrong during video analysis.'
        );

      }

    } finally {

      setBusy(false);

    }
  };


  return (

    <section className="min-h-[75vh] bg-neutral-950 text-white px-4 py-12">

      <div className="max-w-5xl mx-auto">


        {/* PAGE HEADER */}

        <div className="mb-8">

          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-[0.2em]">

            <Activity className="w-4 h-4" />

            Sports Intelligence

          </div>


          <h1 className="text-3xl md:text-4xl font-black mt-3">

            AI Video Performance Lab

          </h1>


          <p className="text-neutral-400 mt-3 max-w-3xl">

            Upload a sports video to analyse basic movement activity,
            video quality and human body-pose detection.

          </p>

        </div>



        {/* MAIN GRID */}

        <div className="grid lg:grid-cols-2 gap-6">


          {/* VIDEO UPLOAD SECTION */}

          <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 space-y-5">


            {/* SPORT SELECTION */}

            <div>

              <label className="block text-sm text-neutral-300 mb-2">

                Select Sport

              </label>


              <select
                value={sport}
                onChange={(e) => setSport(e.target.value)}
                className="w-full rounded-lg bg-neutral-950 border border-neutral-700 p-3 text-white"
                disabled={busy}
              >

                {SPORTS.map((s) => (

                  <option key={s} value={s}>

                    {s}

                  </option>

                ))}

              </select>

            </div>



            {/* VIDEO UPLOAD */}

            <div>

              <label className="block text-sm text-neutral-300 mb-2">

                Upload Sports Video

              </label>


              <label className="flex flex-col items-center justify-center gap-3 min-h-44 border-2 border-dashed border-neutral-700 hover:border-amber-500 rounded-xl cursor-pointer p-6 text-center">


                <Upload className="w-8 h-8 text-amber-400" />


                <span className="font-semibold">

                  {video
                    ? video.name
                    : 'Choose or drop a video file'}

                </span>


                <span className="text-xs text-neutral-500">

                  MP4, MOV, AVI or WEBM Â· Maximum 100 MB

                </span>


                <input
                  type="file"
                  accept=".mp4,.mov,.avi,.webm,video/mp4,video/quicktime,video/x-msvideo,video/webm"
                  className="hidden"
                  onChange={handleVideoChange}
                  disabled={busy}
                />

              </label>

            </div>



            {/* VIDEO PREVIEW */}

            {previewUrl && (

              <video
                src={previewUrl}
                controls
                className="w-full max-h-64 rounded-lg bg-black"
              />

            )}



            {/* ANALYZE BUTTON */}

            <button
              onClick={submit}
              disabled={!video || busy}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-neutral-950 font-bold p-3"
            >

              {busy ? (

                <>

                  <Loader2 className="w-4 h-4 animate-spin" />

                  Analyzing Video...

                </>

              ) : (

                <>

                  <Video className="w-4 h-4" />

                  Analyze Video

                </>

              )}

            </button>



            {/* ERROR MESSAGE */}

            {error && (

              <p className="flex gap-2 text-sm text-rose-300">

                <AlertCircle className="w-4 h-4 shrink-0" />

                {error}

              </p>

            )}

          </div>



          {/* ANALYSIS REPORT */}

          <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">


            <h2 className="font-bold text-lg mb-4">

              Analysis Report

            </h2>


            {!result ? (

              <div className="h-64 flex flex-col items-center justify-center text-center text-neutral-500">

                <Film className="w-10 h-10 mb-3" />

                <p>

                  Your analysis report will appear here.

                </p>

              </div>

            ) : (

              <div className="space-y-5">


                {/* SUCCESS */}

                <div className="flex items-center gap-2 text-emerald-400 text-sm">

                  <CheckCircle2 className="w-4 h-4" />

                  Video Processed Successfully

                </div>



                {/* VIDEO INFORMATION */}

                <div className="grid grid-cols-2 gap-3">

                  {[

                    ['Duration', `${result.duration_seconds} seconds`],

                    ['Frame Rate', `${result.fps} FPS`],

                    [
                      'Resolution',
                      `${result.resolution.width} Ã— ${result.resolution.height}`
                    ],

                    [
                      'Total Frames',
                      result.frame_count.toLocaleString()
                    ],

                    [
                      'Motion Activity',
                      `${result.motion_activity_score}/100`
                    ],

                    [
                      'Brightness',
                      `${result.average_brightness}/255`
                    ]

                  ].map(([key, value]) => (

                    <div
                      key={key}
                      className="rounded-lg bg-neutral-950 p-3"
                    >

                      <div className="text-xs text-neutral-500">

                        {key}

                      </div>

                      <div className="text-lg font-bold mt-1">

                        {value}

                      </div>

                    </div>

                  ))}

                </div>



                {/* MOTION ACTIVITY */}

                <div>

                  <div className="text-sm font-semibold mb-2">

                    Movement Indicator:

                    <span className="text-amber-300 ml-2">

                      {result.motion_level}

                    </span>

                  </div>


                  <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">

                    <div
                      className="h-full bg-amber-400"
                      style={{
                        width: `${result.motion_activity_score}%`
                      }}
                    />

                  </div>

                </div>



                {/* POSE DETECTION */}

                <div className="rounded-lg bg-neutral-950 p-4">

                  <h3 className="font-semibold text-amber-300 mb-3">

                    Body Pose Detection

                  </h3>


                  <div className="grid grid-cols-2 gap-3 text-sm">

                    <div>

                      <p className="text-neutral-500">

                        Pose Detected

                      </p>

                      <p className="font-bold mt-1">

                        {result.pose_analysis.pose_detected
                          ? 'Yes'
                          : 'No'}

                      </p>

                    </div>


                    <div>

                      <p className="text-neutral-500">

                        Detected Frames

                      </p>

                      <p className="font-bold mt-1">

                        {result.pose_analysis.detected_frames}

                      </p>

                    </div>


                    <div>

                      <p className="text-neutral-500">

                        Sampled Frames

                      </p>

                      <p className="font-bold mt-1">

                        {result.pose_analysis.sampled_frames}

                      </p>

                    </div>


                    <div>

                      <p className="text-neutral-500">

                        Landmark Visibility

                      </p>

                      <p className="font-bold mt-1">

                        {result.pose_analysis.average_landmark_visibility}

                      </p>

                    </div>

                  </div>

                </div>



                {/* OBSERVATIONS */}

                <div>

                  <h3 className="font-semibold mb-2">

                    Observations

                  </h3>


                  <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-300">

                    {result.observations.map((item, index) => (

                      <li key={index}>

                        {item}

                      </li>

                    ))}

                  </ul>

                </div>



                {/* LIMITATIONS */}

                <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3">

                  <h3 className="font-semibold text-amber-300 text-sm mb-2">

                    Limitations

                  </h3>


                  <ul className="list-disc pl-5 space-y-1 text-xs text-neutral-400">

                    {result.limitations.map((item, index) => (

                      <li key={index}>

                        {item}

                      </li>

                    ))}

                  </ul>

                </div>



                {/* METHOD */}

                <p className="text-[11px] text-neutral-500">

                  Method: {result.method}.

                  This is not a validated talent score or selection recommendation.

                </p>


              </div>

            )}

          </div>

        </div>



        {/* PRIVACY NOTICE */}

        <p className="text-xs text-neutral-500 mt-6">

          Privacy: Uploaded videos are processed temporarily by the local
          ML backend. Do not upload videos of people without their permission.

        </p>

      </div>

    </section>

  );

};
