import { useEffect, useState, type ReactElement } from 'react';
import { motion } from 'framer-motion';
import Reveal from './Reveal';

const DEVICON_BASE = 'https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/';
const SIMPLE_BASE = 'https://cdn.jsdelivr.net/npm/simple-icons@11/icons/';
const GITHUB_USER = 'SaKin32';

interface Skill {
  name: string;
  path: string;
  mono?: boolean;
  color: string;
  fallbackLevel: number;
  // Matches GitHub's linguist language name for skills that are real,
  // byte-countable languages. Skills without this (frameworks/tools like
  // React, Tailwind, Firebase, Git, GitHub) aren't detectable as raw
  // "languages" by GitHub's API, so they keep an estimated level instead.
  linguistName?: string;
}

interface Category {
  title: string;
  icon: (color: string) => ReactElement;
  skills: Skill[];
}

const CATEGORIES: Category[] = [
  {
    title: 'Languages',
    icon: (c) => (
      <svg viewBox="0 0 24 24" className="w-[17px] h-[17px]" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
      </svg>
    ),
    skills: [
      { name: 'C', path: 'c/c-original.svg', color: '#5C6BC0', fallbackLevel: 80, linguistName: 'C' },
      { name: 'C++', path: 'cplusplus/cplusplus-original.svg', color: '#EC407A', fallbackLevel: 85, linguistName: 'C++' },
      { name: 'JavaScript', path: 'javascript/javascript-original.svg', color: '#FFCA28', fallbackLevel: 82, linguistName: 'JavaScript' },
    ],
  },
  {
    title: 'Frontend',
    icon: (c) => (
      <svg viewBox="0 0 24 24" className="w-[17px] h-[17px]" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
      </svg>
    ),
    skills: [
      { name: 'HTML5', path: 'html5/html5-original.svg', color: '#FF7043', fallbackLevel: 92, linguistName: 'HTML' },
      { name: 'CSS3', path: 'css3/css3-original.svg', color: '#42A5F5', fallbackLevel: 88, linguistName: 'CSS' },
      { name: 'Tailwind CSS', path: 'tailwindcss/tailwindcss-original.svg', color: '#26C6DA', fallbackLevel: 90 },
      { name: 'React.js', path: 'react/react-original.svg', color: '#29B6F6', fallbackLevel: 88 },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: (c) => (
      <svg viewBox="0 0 24 24" className="w-[17px] h-[17px]" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    skills: [
      { name: 'Firebase', path: 'firebase/firebase-plain.svg', color: '#FFA726', fallbackLevel: 75 },
      { name: 'Git', path: 'git/git-original.svg', color: '#EF5350', fallbackLevel: 85 },
      { name: 'GitHub', path: 'github/github-original.svg', mono: true, color: '#AB47BC', fallbackLevel: 85 },
    ],
  },
];

// Fetches every public repo for the user, then GitHub's per-repo language
// byte breakdown, and aggregates it into a language -> percentage map.
// This is real data pulled live from GitHub — not hardcoded.
function useGithubLanguageStats() {
  const [percents, setPercents] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        const repoRes = await fetch(
          `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&type=owner`
        );
        if (!repoRes.ok) throw new Error('repo fetch failed');
        const repos: any[] = await repoRes.json();
        const active = repos.filter((r) => !r.fork).slice(0, 25);

        const langResults = await Promise.all(
          active.map((r) =>
            fetch(r.languages_url)
              .then((res) => (res.ok ? res.json() : {}))
              .catch(() => ({}))
          )
        );

        if (cancelled) return;

        const totals: Record<string, number> = {};
        for (const langs of langResults) {
          for (const [lang, bytes] of Object.entries(langs as Record<string, number>)) {
            totals[lang] = (totals[lang] || 0) + bytes;
          }
        }

        const grandTotal = Object.values(totals).reduce((a, b) => a + b, 0);
        const pct: Record<string, number> = {};
        if (grandTotal > 0) {
          for (const [lang, bytes] of Object.entries(totals)) {
            pct[lang] = Math.round((bytes / grandTotal) * 100);
          }
        }
        setPercents(pct);
      } catch {
        if (!cancelled) setPercents({});
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  return percents;
}

function SkillPill({
  s, i, langPercents,
}: { s: Skill; i: number; langPercents: Record<string, number> | null }) {
  const [src, setSrc] = useState(DEVICON_BASE + s.path);
  const [failedOnce, setFailedOnce] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleError = () => {
    if (!failedOnce) {
      setFailedOnce(true);
      const slug = s.name.toLowerCase().replace(/[^a-z0-9]/g, '').replace('js', 'javascript');
      setSrc(SIMPLE_BASE + slug + '.svg');
    }
  };

  // Real GitHub % if this skill maps to an actual detected language and
  // we have data for it; otherwise fall back to the estimated level.
  const realPct = s.linguistName ? langPercents?.[s.linguistName] : undefined;
  const level = realPct !== undefined && realPct > 0 ? realPct : s.fallbackLevel;

  return (
    <Reveal
      dir="up"
      delay={(i % 6) * 0.05}
      className={`relative inline-block ${hovering ? 'z-50' : 'z-0'}`}
    >
      <div
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        }}
        className="relative flex items-center gap-3 bg-[var(--panel)] border border-white/10 rounded-lg py-4 px-5 transition-all hover:-translate-y-0.5 group"
        style={{ borderColor: hovering ? s.color : undefined, boxShadow: hovering ? `0 0 18px ${s.color}35` : undefined }}
      >
        <img
          src={src}
          onError={handleError}
          alt={s.name}
          className="w-[28px] h-[28px] transition-transform duration-300 group-hover:scale-[1.15]"
          style={s.mono ? { filter: 'invert(1) brightness(1.6)' } : {}}
        />
        <span className="text-[16px] text-[var(--gray)] whitespace-nowrap">{s.name}</span>

        {hovering && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute z-30 flex flex-col items-center gap-1 rounded-md border p-1.5"
            style={{
              left: pos.x + 16,
              top: pos.y + 16,
              borderColor: `${s.color}55`,
              background: '#0a0a0a',
              boxShadow: `0 14px 50px rgba(0,0,0,.65), 0 0 20px ${s.color}30`,
            }}
          >
            <span className="font-display font-bold text-[13px]" style={{ color: s.color }}>
              {level}%
            </span>
            <div className="h-[3px] w-[50px] rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: s.color, boxShadow: `0 0 8px ${s.color}` }}
                initial={{ width: 0 }}
                animate={{ width: `${level}%` }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </motion.div>
        )}
      </div>
    </Reveal>
  );
}

function CategoryBlock({
  cat, langPercents,
}: { cat: Category; langPercents: Record<string, number> | null }) {
  return (
    <div className="mb-11">
      <Reveal dir="up">
        <div className="flex items-center gap-2.5 mb-5 font-mono text-[15px] font-semibold text-[var(--red)] tracking-wide">
          {cat.icon('var(--red)')}
          {cat.title}:
        </div>
      </Reveal>
      <div className="flex flex-wrap gap-4">
        {cat.skills.map((s, i) => (
          <SkillPill key={s.name} s={s} i={i} langPercents={langPercents} />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const langPercents = useGithubLanguageStats();

  return (
    <section id="skills" className="relative z-10 px-[6vw] py-[90px] overflow-hidden">
      {/* Skills: twinkling constellation dots — distinct from About's drifting glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {Array.from({ length: 22 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[var(--red)]"
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }}
            animate={{ opacity: [0.08, 0.55, 0.08], scale: [1, 1.8, 1] }}
            transition={{ duration: 3 + (i % 5), repeat: Infinity, delay: (i % 7) * 0.3, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <Reveal dir="up">
        <div className="font-mono text-xs text-[var(--red)] tracking-[0.1em] inline-flex items-center gap-2 mb-3.5">
          <span className="w-[7px] h-[7px] rounded-full bg-[var(--red)] shadow-[0_0_8px_var(--red)]" />
          SKILLS
        </div>
      </Reveal>
      <Reveal dir="up" delay={0.05}>
        <h2 className="font-display font-extrabold text-[clamp(28px,4vw,44px)] mb-10">Tech I work with</h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
        {CATEGORIES.map((cat) => (
          <CategoryBlock key={cat.title} cat={cat} langPercents={langPercents} />
        ))}
      </div>
    </section>
  );
}