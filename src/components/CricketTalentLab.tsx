
import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  BrainCircuit,
  ChartNoAxesCombined,
  Loader2,
  Target,
} from 'lucide-react';

type Metric = {
  key: string;
  label: string;
};

type SportConfig = {
  name: string;
  metrics: Metric[];
};

type Result = {
  sport: string;
  assessment: string;
  score: number;
  metricScores: {
    metric: string;
    value: number;
    indicator: number;
  }[];
  strengths: string[];
  developmentAreas: string[];
  method: string;
  note: string;
};

// Direct connection to the deployed Render backend
const API = 'https://sports-connect-1.onrender.com';

const fallbackSports: SportConfig[] = [
  {
    name: 'Cricket',
    metrics: [
      { key: 'matches', label: 'Matches played' },
      { key: 'batting_average', label: 'Batting average' },
      { key: 'strike_rate', label: 'Strike rate' },
      { key: 'wickets', label: 'Wickets' },
      { key: 'economy', label: 'Bowling economy' },
      { key: 'catches', label: 'Catches' },
      { key: 'fitness', label: 'Fitness test score (0-100)' },
    ],
  },
  {
    name: 'Football',
    metrics: [
      { key: 'matches', label: 'Matches played' },
      { key: 'goals', label: 'Goals' },
      { key: 'assists', label: 'Assists' },
      { key: 'pass_accuracy', label: 'Pass accuracy (%)' },
      { key: 'successful_tackles', label: 'Successful tackles' },
      { key: 'sprint_speed', label: 'Sprint speed (km/h)' },
      { key: 'fitness', label: 'Fitness test score (0-100)' },
    ],
  },
  {
    name: 'Volleyball',
    metrics: [
      { key: 'matches', label: 'Matches played' },
      { key: 'successful_spikes', label: 'Successful spikes' },
      { key: 'blocks', label: 'Successful blocks' },
      { key: 'serve_accuracy', label: 'Serve accuracy (%)' },
      { key: 'receive_accuracy', label: 'Receive accuracy (%)' },
      { key: 'jump_height', label: 'Vertical jump (cm)' },
      { key: 'fitness', label: 'Fitness test score (0-100)' },
    ],
  },
  {
    name: 'Kabaddi',
    metrics: [
      { key: 'matches', label: 'Matches played' },
      { key: 'raid_points', label: 'Raid points' },
      { key: 'tackle_points', label: 'Tackle points' },
      { key: 'successful_raids', label: 'Successful raids (%)' },
      { key: 'successful_tackles', label: 'Successful tackles (%)' },
      { key: 'agility', label: 'Agility test score (0-100)' },
      { key: 'fitness', label: 'Fitness test score (0-100)' },
    ],
  },
  {
    name: 'Athletics',
    metrics: [
      { key: 'event_best', label: 'Event performance score (0-100)' },
      { key: 'personal_improvement', label: 'Improvement vs. previous best (%)' },
      { key: 'consistency', label: 'Performance consistency (0-100)' },
      { key: 'fitness', label: 'Fitness test score (0-100)' },
      { key: 'training_consistency', label: 'Training consistency (%)' },
    ],
  },
  {
    name: 'Hockey',
    metrics: [
      { key: 'matches', label: 'Matches played' },
      { key: 'goals', label: 'Goals' },
      { key: 'assists', label: 'Assists' },
      { key: 'successful_tackles', label: 'Successful tackles' },
      { key: 'pass_accuracy', label: 'Pass accuracy (%)' },
      { key: 'sprint_speed', label: 'Sprint speed (km/h)' },
      { key: 'fitness', label: 'Fitness test score (0-100)' },
    ],
  },
  {
    name: 'Badminton',
    metrics: [
      { key: 'matches', label: 'Matches played' },
      { key: 'win_rate', label: 'Match win rate (%)' },
      { key: 'smash_accuracy', label: 'Smash accuracy (%)' },
      { key: 'unforced_errors', label: 'Unforced errors per match' },
      { key: 'court_coverage', label: 'Court coverage score (0-100)' },
      { key: 'agility', label: 'Agility test score (0-100)' },
      { key: 'fitness', label: 'Fitness test score (0-100)' },
    ],
  },
  {
    name: 'Basketball',
    metrics: [
      { key: 'matches', label: 'Matches played' },
      { key: 'points', label: 'Points per game' },
      { key: 'rebounds', label: 'Rebounds per game' },
      { key: 'assists', label: 'Assists per game' },
      { key: 'free_throw', label: 'Free throw accuracy (%)' },
      { key: 'vertical_jump', label: 'Vertical jump (cm)' },
      { key: 'fitness', label: 'Fitness test score (0-100)' },
    ],
  },
  {
    name: 'Kho-Kho',
    metrics: [
      { key: 'matches', label: 'Matches played' },
      { key: 'touch_points', label: 'Touch points' },
      { key: 'successful_defences', label: 'Successful defensive plays' },
      { key: 'sprint_speed', label: 'Sprint speed (km/h)' },
      { key: 'agility', label: 'Agility test score (0-100)' },
      { key: 'stamina', label: 'Stamina test score (0-100)' },
    ],
  },
  {
    name: 'Wrestling',
    metrics: [
      { key: 'matches', label: 'Matches played' },
      { key: 'win_rate', label: 'Match win rate (%)' },
      { key: 'takedowns', label: 'Successful takedowns' },
      { key: 'defence', label: 'Defence success (%)' },
      { key: 'strength', label: 'Strength test score (0-100)' },
      { key: 'stamina', label: 'Stamina test score (0-100)' },
      { key: 'fitness', label: 'Fitness test score (0-100)' },
    ],
  },
];

const defaults: Record<string, number> = {
  matches: 20,
  batting_average: 28,
  strike_rate: 110,
  wickets: 8,
  economy: 7.5,
  catches: 5,
  fitness: 75,
  goals: 8,
  assists: 6,
  pass_accuracy: 75,
  successful_tackles: 25,
  sprint_speed: 27,
  successful_spikes: 35,
  blocks: 15,
  serve_accuracy: 70,
  receive_accuracy: 72,
  jump_height: 40,
  raid_points: 30,
  tackle_points: 20,
  successful_raids: 50,
  agility: 70,
  event_best: 70,
  personal_improvement: 3,
  consistency: 70,
  training_consistency: 75,
  win_rate: 55,
  smash_accuracy: 60,
  unforced_errors: 10,
  court_coverage: 70,
  points: 10,
  rebounds: 4,
  free_throw: 65,
  vertical_jump: 45,
  touch_points: 25,
  successful_defences: 15,
  stamina: 70,
  takedowns: 15,
  defence: 60,
  strength: 70,
};

export const CricketTalentLab: React.FC = () => {
  const [sports, setSports] = useState<SportConfig[]>(fallbackSports);
  const [sport, setSport] = useState('Cricket');
  const [age, setAge] = useState(18);
  const [values, setValues] = useState<Record<string, number>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [apiStatus, setApiStatus] = useState<'checking' | 'connected' | 'offline'>('checking');

  const selected = useMemo(
    () => sports.find((s) => s.name === sport) || fallbackSports[0],
    [sports, sport]
  );

  // Check backend connection and load available sports
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await fetch(`${API}/api/sports`);

        if (!response.ok) {
          throw new Error('Backend returned an error.');
        }

        const data = await response.json();

        if (data?.sports?.length) {
          setSports(data.sports);
        }

        setApiStatus('connected');
      } catch {
        setApiStatus('offline');
      }
    };

    checkBackend();
  }, []);

  // Initialize sport-specific metrics
  useEffect(() => {
    const next: Record<string, number> = {};

    selected.metrics.forEach((metric) => {
      next[metric.key] = defaults[metric.key] ?? 10;
    });

    setValues(next);
    setResult(null);
    setError('');
  }, [sport, selected]);

  const update = (key: string, value: string) => {
    setValues((old) => ({
      ...old,
      [key]: Number(value),
    }));
  };

  // Submit assessment to FastAPI
  const analyze = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch(`${API}/api/assess`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sport,
          age,
          metrics: values,
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          typeof payload?.detail === 'string'
            ? payload.detail
            : payload?.detail?.message || `Assessment failed (${response.status}).`;

        throw new Error(message);
      }

      if (
        typeof payload?.score !== 'number' ||
        !Array.isArray(payload?.metricScores)
      ) {
        throw new Error('The backend returned an unexpected assessment response.');
      }

      setResult(payload);
    } catch (err) {
      if (err instanceof TypeError) {
        setError(
          'Cannot connect to the Sports Connect backend. Please check your internet connection or backend availability.'
        );
      } else {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to complete the assessment.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white px-4 py-12 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 text-amber-400 text-sm font-bold tracking-widest uppercase">
            <BrainCircuit size={18} />
            Sports Intelligence
          </div>

          <h1 className="text-4xl sm:text-5xl font-black mt-3">
            Multi-Sport <span className="text-amber-400">Talent Lab</span>
          </h1>

          <p className="text-neutral-400 mt-3 max-w-2xl">
            Enter sport-specific performance records to receive an explainable
            baseline assessment and coaching review points.
          </p>

          <div className="mt-4 text-xs">
            {apiStatus === 'checking' && (
              <span className="text-amber-400">Checking backend connection...</span>
            )}
            {apiStatus === 'connected' && (
              <span className="text-emerald-400">● Backend connected</span>
            )}
            {apiStatus === 'offline' && (
              <span className="text-rose-400">● Backend connection unavailable</span>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_0.9fr] gap-6">
          <form
            onSubmit={analyze}
            className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 sm:p-8"
          >
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Activity className="text-amber-400" />
              Performance data
            </h2>

            <div className="grid sm:grid-cols-2 gap-5">
              <label className="text-sm text-neutral-300">
                Sport
                <select
                  value={sport}
                  onChange={(e) => setSport(e.target.value)}
                  className="mt-2 w-full rounded-lg bg-neutral-950 border border-neutral-700 px-4 py-3 text-white"
                >
                  {sports.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-sm text-neutral-300">
                Age
                <input
                  type="number"
                  min="8"
                  max="60"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  required
                  className="mt-2 w-full rounded-lg bg-neutral-950 border border-neutral-700 px-4 py-3 text-white"
                />
              </label>

              {selected.metrics.map((m) => (
                <label key={m.key} className="text-sm text-neutral-300">
                  {m.label}
                  <input
                    type="number"
                    min="0"
                    max="10000"
                    step="0.1"
                    required
                    value={values[m.key] ?? 0}
                    onChange={(e) => update(m.key, e.target.value)}
                    className="mt-2 w-full rounded-lg bg-neutral-950 border border-neutral-700 px-4 py-3 text-white outline-none focus:border-amber-400"
                  />
                </label>
              ))}
            </div>

            <button
              disabled={loading}
              className="mt-8 w-full rounded-lg bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-black font-bold py-3.5 flex items-center justify-center gap-2"
            >
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Target size={18} />
              )}
              {loading ? 'Assessing performance' : 'Assess player'}
            </button>

            {error && (
              <p className="text-rose-400 text-sm mt-4">{error}</p>
            )}
          </form>

          <section className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 sm:p-8">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <ChartNoAxesCombined className="text-amber-400" />
              Assessment results
            </h2>

            {!result ? (
              <div className="h-[330px] flex flex-col items-center justify-center text-center text-neutral-500">
                <BrainCircuit size={48} className="mb-4 opacity-40" />
                <p>
                  Choose a sport and submit performance data to view results.
                </p>
              </div>
            ) : (
              <div className="mt-8">
                <div className="text-sm text-neutral-400">
                  Experimental indicator score
                </div>

                <div className="text-6xl font-black text-amber-400 mt-1">
                  {result.score}
                  <span className="text-2xl text-neutral-500">/100</span>
                </div>

                <div className="mt-3 inline-block rounded-full bg-amber-400/10 text-amber-300 px-4 py-2 font-semibold">
                  {result.assessment}
                </div>

                <p className="text-xs text-neutral-500 mt-2">
                  {result.method}
                </p>

                <div className="mt-6 space-y-3">
                  {result.metricScores.map((m) => (
                    <div key={m.metric}>
                      <div className="flex justify-between text-xs text-neutral-400">
                        <span>{m.metric}</span>
                        <span>{m.indicator}/100</span>
                      </div>

                      <div className="h-2 bg-neutral-800 rounded-full mt-1 overflow-hidden">
                        <div
                          className="h-full bg-amber-400 rounded-full"
                          style={{
                            width: `${Math.min(100, Math.max(0, m.indicator))}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-5 mt-7">
                  <div>
                    <h3 className="font-bold mb-3">Positive indicators</h3>
                    {result.strengths.map((x) => (
                      <p
                        key={x}
                        className="text-sm text-emerald-300 mb-2"
                      >
                        ✓ {x}
                      </p>
                    ))}
                  </div>

                  <div>
                    <h3 className="font-bold mb-3">Review with coach</h3>
                    {result.developmentAreas.map((x) => (
                      <p
                        key={x}
                        className="text-sm text-amber-200 mb-2"
                      >
                        • {x}
                      </p>
                    ))}
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-neutral-500 border-t border-neutral-800 mt-6 pt-4">
                  {result.note}
                </p>
              </div>
            )}
          </section>
        </div>

        <p className="text-xs text-neutral-500 mt-6">
          Prototype: currently an explainable, rule-based baseline, not a
          trained or validated ML model. Performance thresholds are
          illustrative and must be calibrated with verified sport-specific
          records and coach review.
        </p>
      </div>
    </div>
  );
};