import { useEffect, useState } from 'react';

const HANDLE = 'Comando_32';
const PROFILE_URL = `https://codeforces.com/profile/${HANDLE}`;
const API = 'https://codeforces.com/api';

type CfInfo = {
  handle: string;
  rating?: number;
  maxRating?: number;
  rank?: string;
  maxRank?: string;
  registrationTimeSeconds: number;
};

type CfContest = {
  contestName: string;
  rank: number;
  oldRating: number;
  newRating: number;
  ratingUpdateTimeSeconds: number;
};

type CfStatus = {
  verdict?: string;
  problem?: { contestId?: number; index?: string; name?: string };
};

type CfResponse<T> = { status: string; result: T };

type CpData = {
  info: CfInfo;
  contests: CfContest[];
  solved: number;
  submissions: number;
};

const RANK_COLORS: Record<string, string> = {
  newbie: '#9aa0a6',
  pupil: '#22c55e',
  specialist: '#03a89e',
  expert: '#4285f4',
  'candidate master': '#aa00aa',
  master: '#ff8c00',
  'international master': '#ff8c00',
  grandmaster: '#ff3333',
  'international grandmaster': '#ff3333',
  'legendary grandmaster': '#ff3333',
};

const rankColor = (rank?: string) =>
  RANK_COLORS[(rank ?? '').toLowerCase()] ?? 'var(--red-3)';

const fmtMonthYear = (sec: number) =>
  new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(
    new Date(sec * 1000)
  );

function RatingChart({ contests }: { contests: CfContest[] }) {
  const W = 320;
  const H = 150;
  const padX = 14;
  const padTop = 18;
  const padBottom = 20;

  const ratings = contests.map((c) => c.newRating);
  const min = Math.min(...ratings);
  const max = Math.max(...ratings);
  const span = Math.max(1, max - min);
  const step = (W - padX * 2) / (contests.length - 1);

  const pts = ratings.map((r, i) => {
    const x = padX + i * step;
    const y = padTop + (1 - (r - min) / span) * (H - padTop - padBottom);
    return [x, y] as const;
  });

  const line = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const last = pts[pts.length - 1];
  const area = `${padX},${H - padBottom} ${line} ${(padX + (contests.length - 1) * step).toFixed(1)},${H - padBottom}`;

  return (
    <svg className="cp-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Rating history">
      <defs>
        <linearGradient id="cpFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff2338" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#ff2338" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#cpFill)" />
      <polyline
        points={line}
        fill="none"
        stroke="#ff2338"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {pts.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i === pts.length - 1 ? 4 : 2.2}
          fill={i === pts.length - 1 ? '#fff' : '#ff6b78'}
        />
      ))}
      <text x={padX} y={11} className="cp-axis">
        max {max}
      </text>
      <text x={padX} y={H - 4} className="cp-axis">
        min {min}
      </text>
      <text
        x={last[0]}
        y={Math.max(12, last[1] - 10)}
        textAnchor="end"
        className="cp-axis cp-axis-strong"
      >
        {ratings[ratings.length - 1]}
      </text>
    </svg>
  );
}

export default function CPHistory() {
  const [data, setData] = useState<CpData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let alive = true;

    const load = async () => {
      try {
        const [infoRes, ratingRes, statusRes] = await Promise.all([
          fetch(`${API}/user.info?handles=${HANDLE}`).then(
            (r) => r.json() as Promise<CfResponse<CfInfo[]>>
          ),
          fetch(`${API}/user.rating?handle=${HANDLE}`).then(
            (r) => r.json() as Promise<CfResponse<CfContest[]>>
          ),
          fetch(`${API}/user.status?handle=${HANDLE}&from=1&count=10000`).then(
            (r) => r.json() as Promise<CfResponse<CfStatus[]>>
          ),
        ]);

        if (!alive) return;
        if (infoRes.status !== 'OK' || !infoRes.result?.length) {
          throw new Error('Codeforces response failed');
        }

        const solved = new Set<string>();
        if (statusRes.status === 'OK') {
          statusRes.result.forEach((s) => {
            if (s.verdict === 'OK' && s.problem) {
              solved.add(
                `${s.problem.contestId ?? ''}${s.problem.index ?? ''}${s.problem.name ?? ''}`
              );
            }
          });
        }

        setData({
          info: infoRes.result[0],
          contests: ratingRes.status === 'OK' ? ratingRes.result : [],
          solved: solved.size,
          submissions: statusRes.status === 'OK' ? statusRes.result.length : 0,
        });
      } catch {
        if (alive) setError(true);
      }
    };

    load();
    return () => {
      alive = false;
    };
  }, []);

  const info = data?.info;
  const contests = data?.contests ?? [];
  const recent = contests.slice(-3).reverse();
  const color = rankColor(info?.rank);

  return (
    <section id="cp" className="cp">
      <h2>
        CP<span>history</span>
      </h2>

      <div className="cp-wrap">
        <div className="cp-panel">
          <div className="cp-head">
            <span className="cp-logo">
              <img src="/logos/codeforces.svg" alt="Codeforces logo" />
            </span>
            <div className="cp-id">
              <span className="cp-kicker">Codeforces profile</span>
              <div className="cp-id-row">
                <a className="cp-handle" href={PROFILE_URL} target="_blank" rel="noreferrer">
                  {HANDLE}
                </a>
                {info?.rank && (
                  <span className="cp-rank" style={{ color, borderColor: color }}>
                    {info.rank}
                  </span>
                )}
              </div>
            </div>
            <a className="cp-btn" href={PROFILE_URL} target="_blank" rel="noreferrer">
              View profile ↗
            </a>
          </div>

          {error && !data ? (
            <p className="cp-msg">
              Live stats could not load now. Open the Codeforces profile to see them.
            </p>
          ) : (
            <div className="cp-stats">
              <div className="cp-stat">
                <small>Current rating</small>
                <b style={{ color }}>{info?.rating ?? '—'}</b>
              </div>
              <div className="cp-stat">
                <small>Max rating</small>
                <b>{info?.maxRating ?? '—'}</b>
              </div>
              <div className="cp-stat">
                <small>Contests</small>
                <b>{data ? contests.length : '—'}</b>
              </div>
              <div className="cp-stat">
                <small>Problems solved</small>
                <b>{data?.solved ?? '—'}</b>
              </div>
              <div className="cp-stat">
                <small>Submissions</small>
                <b>{data?.submissions ?? '—'}</b>
              </div>
              <div className="cp-stat">
                <small>Member since</small>
                <b className="cp-small-value">
                  {info ? fmtMonthYear(info.registrationTimeSeconds) : '—'}
                </b>
              </div>
            </div>
          )}
        </div>

        <div className="cp-panel">
          <p className="cp-title">Rating journey</p>
          {data && contests.length >= 2 ? (
            <RatingChart contests={contests} />
          ) : (
            <p className="cp-msg">
              {error
                ? 'Live chart is not available now.'
                : data
                  ? 'No rated contests yet.'
                  : 'Loading live stats…'}
            </p>
          )}

          {recent.length > 0 && (
            <div className="cp-recent">
              {recent.map((c) => {
                const delta = c.newRating - c.oldRating;
                return (
                  <div className="cp-recent-row" key={c.ratingUpdateTimeSeconds}>
                    <span className="name">{c.contestName}</span>
                    <span className="rank">#{c.rank}</span>
                    <span className={delta >= 0 ? 'delta up' : 'delta down'}>
                      {delta >= 0 ? '+' : ''}
                      {delta}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
