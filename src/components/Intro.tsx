import { useEffect, useRef, useState } from 'react';

const LOGO_MAP: Record<string, string> = {
  c: 'c/c-original.svg',
  cplusplus: 'cplusplus/cplusplus-original.svg',
  java: 'java/java-original.svg',
  python: 'python/python-original.svg',
  javascript: 'javascript/javascript-original.svg',
  typescript: 'typescript/typescript-original.svg',
  swift: 'swift/swift-original.svg',
  kotlin: 'kotlin/kotlin-original.svg',
  php: 'php/php-original.svg',
  ruby: 'ruby/ruby-original.svg',
  csharp: 'csharp/csharp-original.svg',
  dart: 'dart/dart-original.svg',
  go: 'go/go-original.svg',
  rust: 'rust/rust-original.svg',
  r: 'r/r-original.svg',
  bash: 'bash/bash-original.svg',
  haskell: 'haskell/haskell-original.svg',
  scala: 'scala/scala-original.svg',
  react: 'react/react-original.svg',
  html5: 'html5/html5-original.svg',
  css3: 'css3/css3-original.svg',
};
const CODES = Object.keys(LOGO_MAP);
const IMG_BASE = 'https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const TOTAL_MS = 5000;

export default function Intro({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [current, setCurrent] = useState('');
  const [glow, setGlow] = useState(20);
  const [progress, setProgress] = useState(0);
  const [particles, setParticles] = useState<{ id: number; dx: number; dy: number }[]>([]);
  const ringRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef(shuffle(CODES));
  const rotDirRef = useRef(Math.random() > 0.5 ? 1 : -1);
  const glowBaseRef = useRef(12 + Math.random() * 10);

  useEffect(() => {
    let startTime: number | null = null;
    let lastSwap = 0;
    let idx = 0;
    let settled = false;
    let raf: number;

    const easeOutQuad = (t: number) => 1 - (1 - t) * (1 - t);

    const frame = (ts: number) => {
      if (startTime === null) startTime = ts;
      const elapsed = ts - startTime;
      const t = Math.min(elapsed / TOTAL_MS, 1);
      setProgress(t * 100);
      const eased = easeOutQuad(t);
      const interval = 70 + eased * 350;

      if (elapsed < TOTAL_MS - 260) {
        if (elapsed - lastSwap >= interval) {
          lastSwap = elapsed;
          const code = sequenceRef.current[idx % sequenceRef.current.length];
          idx++;
          setCurrent(code);
          setGlow(glowBaseRef.current + Math.random() * 14);
        }
        raf = requestAnimationFrame(frame);
      } else if (elapsed < TOTAL_MS) {
        if (!settled) {
          settled = true;
          const finalLogo = sequenceRef.current[sequenceRef.current.length - 1];
          setCurrent(finalLogo);
          setGlow(34);
        }
        raf = requestAnimationFrame(frame);
      } else {
        finish();
      }
    };

    const finish = () => {
      const rect = ringRef.current?.getBoundingClientRect();
      if (rect) {
        const burst = Array.from({ length: 26 }, (_, i) => {
          const angle = Math.random() * Math.PI * 2;
          const dist = 60 + Math.random() * 140;
          return { id: i, dx: Math.cos(angle) * dist, dy: Math.sin(angle) * dist };
        });
        setParticles(burst);
      }
      setTimeout(() => {
        setFading(true);
        onDone();
        setTimeout(() => setVisible(false), 950);
      }, 260);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black transition-all duration-[900ms]"
      style={fading ? { opacity: 0, filter: 'blur(6px)', pointerEvents: 'none' } : {}}
    >
      <div ref={ringRef} className="relative w-[220px] h-[220px] flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-full border border-[rgba(122,14,29,1)]"
          style={{
            boxShadow: '0 0 40px rgba(255,26,60,.15), inset 0 0 40px rgba(255,26,60,.08)',
            animation: 'ringPulse 2.4s ease-in-out infinite',
          }}
        />
        {current && (
          <img
            key={current}
            src={IMG_BASE + LOGO_MAP[current]}
            alt={current}
            className="relative z-10 w-[92px] h-[92px] transition-all duration-200"
            style={{
              filter: `drop-shadow(0 0 ${glow}px rgba(255,26,60,.7))`,
              transform: `rotate(${(Math.random() * 6 * rotDirRef.current).toFixed(1)}deg)`,
            }}
          />
        )}
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute rounded-full bg-red-500 pointer-events-none"
            style={{
              width: 3, height: 3, left: '50%', top: '50%',
              animation: `burst-${p.id} 0.9s cubic-bezier(.2,.8,.2,1) forwards`,
              // inline keyframes not supported; approximate with transform via style tag below
            }}
          />
        ))}
      </div>
      <div className="absolute bottom-[14%] left-1/2 -translate-x-1/2 w-[180px] h-[2px] bg-white/10 overflow-hidden">
        <span
          className="block h-full bg-[var(--red)]"
          style={{ width: `${progress}%`, boxShadow: '0 0 10px var(--red)' }}
        />
      </div>
      <style>{particles
        .map(
          (p) => `@keyframes burst-${p.id}{to{transform:translate(${p.dx}px,${p.dy}px);opacity:0;}}`
        )
        .join('\n')}</style>
    </div>
  );
}
