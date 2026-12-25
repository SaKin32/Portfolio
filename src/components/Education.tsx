import { useEffect, useRef, useState } from 'react';

type EduItem = {
  num: string;
  period: string;
  title: string;
  place: string;
  desc: string;
};

const EDUCATION: EduItem[] = [
  {
    num: '01',
    period: '2020',
    title: 'Secondary School Certificate (SSC)',
    place: 'Shaheed Police Smrity College, Dhaka',
    desc: 'Completed SSC with a GPA of 5.00 in Science.',
  },
  {
    num: '02',
    period: '2020 – 2022',
    title: 'Higher Secondary Certificate (HSC)',
    place: 'BCIC College, Dhaka',
    desc: 'Completed HSC with a GPA of 5.00 in Science.',
  },
  {
    num: '03',
    period: '2025 – Present',
    title: 'B.Sc. in Computer Science & Engineering',
    place: 'Bangladesh University of Business & Technology (BUBT), Dhaka',
    desc: 'Currently pursuing B.Sc. (Engg.) in CSE, focusing on software engineering, algorithms, and web development.',
  },
];

export default function Education() {
  const secRef = useRef<HTMLElement | null>(null);
  const dialRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [dims, setDims] = useState({ w: 1200, h: 640 });

  useEffect(() => {
    const measure = () => {
      const el = dialRef.current;
      if (!el) return;
      setDims({ w: el.clientWidth, h: el.clientHeight });
    };

    let rafId = 0;
    const update = () => {
      const sec = secRef.current;
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      const total = Math.max(1, r.height - window.innerHeight);
      const p = Math.max(0, Math.min(1, -r.top / total));
      setProgress(p);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    measure();
    update();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const isMobile = dims.w <= 700;
  const dialPos = progress * (EDUCATION.length - 1);
  const activeIdx = Math.min(
    EDUCATION.length - 1,
    Math.round(dialPos)
  );

  // Responsive circle geometry so the arc, dot markers, and text NEVER overlap
  const R = isMobile ? Math.max(120, dims.h * 0.34) : Math.min(dims.h * 0.62, 420);
  const cx = isMobile ? -R + 18 : -R + Math.min(140, dims.w * 0.14);
  const cy = dims.h * 0.5;
  const angleStep = isMobile ? 46 : 36; // degrees between items along the arc
  const circum = 2 * Math.PI * R;

  // Smooth jump when user clicks a step indicator
  const jumpTo = (idx: number) => {
    const sec = secRef.current;
    if (!sec) return;
    const top = sec.getBoundingClientRect().top + window.scrollY;
    const total = Math.max(1, sec.offsetHeight - window.innerHeight);
    const targetY = top + (idx / (EDUCATION.length - 1)) * total;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section id="education" ref={secRef}>
      <div className="stage">
        <div className="edu-head">
          <h2>
            Education<span>timeline</span>
          </h2>
          <div className="edu-nav" role="tablist" aria-label="Education steps">
            {EDUCATION.map((item, i) => (
              <button
                key={item.num}
                type="button"
                role="tab"
                aria-selected={i === activeIdx}
                className={i === activeIdx ? 'active' : ''}
                onClick={() => jumpTo(i)}
              >
                {item.num}
              </button>
            ))}
          </div>
        </div>

        <div className="dial" ref={dialRef}>
          {/* Responsive SVG dial ring + animated progress arc + dot nodes */}
          <svg
            className="ring"
            width={dims.w}
            height={dims.h}
            viewBox={`0 0 ${dims.w} ${dims.h}`}
            aria-hidden="true"
            style={{ inset: 0, width: '100%', height: '100%' }}
          >
            {/* Outer subtle dashed track */}
            <circle
              cx={cx}
              cy={cy}
              r={R + (isMobile ? 0 : 18)}
              fill="none"
              stroke="#2447f51c"
              strokeWidth="1.5"
              strokeDasharray="6 10"
            />
            {/* Main track circle */}
            <circle
              cx={cx}
              cy={cy}
              r={R}
              fill="none"
              stroke="#2447f528"
              strokeWidth="2"
            />
            {/* Tick marks along the right-facing arc */}
            {Array.from({ length: 19 }).map((_, t) => {
              const deg = (t - 9) * 8;
              const rad = (deg * Math.PI) / 180;
              const r1 = R - 6;
              const r2 = R + (t % 3 === 0 ? 10 : 4);
              return (
                <line
                  key={t}
                  x1={cx + Math.cos(rad) * r1}
                  y1={cy + Math.sin(rad) * r1}
                  x2={cx + Math.cos(rad) * r2}
                  y2={cy + Math.sin(rad) * r2}
                  stroke={t % 3 === 0 ? '#2447f555' : '#2447f522'}
                  strokeWidth={t % 3 === 0 ? 2 : 1}
                />
              );
            })}
            {/* Active sweeping blue arc */}
            <circle
              cx={cx}
              cy={cy}
              r={R}
              fill="none"
              stroke="url(#eduGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circum}
              strokeDashoffset={circum * (1 - (0.04 + progress * 0.24))}
              transform={`rotate(-${48 + progress * 4} ${cx} ${cy})`}
            />
            {/* Glowing indicator nodes for each education milestone */}
            {EDUCATION.map((item, i) => {
              const deg = (i - dialPos) * angleStep;
              const rad = (deg * Math.PI) / 180;
              const nx = cx + Math.cos(rad) * R;
              const ny = cy + Math.sin(rad) * R;
              const isOn = i === activeIdx;
              return (
                <g key={item.num}>
                  {isOn && (
                    <circle
                      cx={nx}
                      cy={ny}
                      r={14}
                      fill="#2447f522"
                    />
                  )}
                  <circle
                    cx={nx}
                    cy={ny}
                    r={isOn ? 7 : 4.5}
                    fill={isOn ? '#2447f5' : '#fff'}
                    stroke="#2447f5"
                    strokeWidth="2.5"
                  />
                </g>
              );
            })}
            <defs>
              <linearGradient id="eduGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2447f5" />
                <stop offset="100%" stopColor="#62d2ff" />
              </linearGradient>
            </defs>
          </svg>

          {/* Education milestone rows positioned strictly outside the arc */}
          {EDUCATION.map((item, i) => {
            const delta = i - dialPos;
            const deg = delta * angleStep;
            const rad = (deg * Math.PI) / 180;
            const arcX = cx + Math.cos(rad) * R;
            const arcY = cy + Math.sin(rad) * R;
            const isOn = i === activeIdx;
            const dist = Math.abs(delta);
            const gap = isMobile ? 22 : 44;

            return (
              <div
                key={item.num}
                className={`st${isOn ? ' on' : ''}`}
                style={{
                  left: `${(arcX + gap).toFixed(1)}px`,
                  top: `${arcY.toFixed(1)}px`,
                  opacity: Math.max(0.14, 1 - dist * 0.78),
                  transform: `scale(${Math.max(0.76, 1 - dist * 0.16).toFixed(3)})`,
                  transformOrigin: 'left center',
                  pointerEvents: isOn ? 'auto' : 'none',
                }}
              >
                <b>{item.num}</b>
                <div className="edu-copy">
                  <small>{item.period}</small>
                  <h3>{item.title}</h3>
                  <p className="edu-place">{item.place}</p>
                  <p className="edu-desc">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
