import { useEffect, useState } from 'react';

// Editorial, typography-led intro using the site's existing Gothic display
// font. Adds subtle motion — letters staggering up into place and a soft
// ambient glow pulse — while staying restrained (no gimmicky effects).
const NAME = 'Md Showkotul Islam';
const LETTER_STAGGER_MS = 28;
const REVEAL_START = 250;
const LINE_START = REVEAL_START + NAME.length * LETTER_STAGGER_MS + 250;
const TOTAL_MS = LINE_START + 900;

export default function Intro({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);
  const [stage, setStage] = useState<'idle' | 'in' | 'line' | 'out'>('idle');

  useEffect(() => {
    const raf = requestAnimationFrame(() => setStage('in'));
    const t1 = setTimeout(() => setStage('line'), LINE_START);
    const t2 = setTimeout(() => {
      setStage('out');
      onDone();
    }, TOTAL_MS);
    const t3 = setTimeout(() => setVisible(false), TOTAL_MS + 650);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  const shown = stage !== 'idle';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-[650ms] px-6 overflow-hidden"
      style={stage === 'out' ? { opacity: 0, pointerEvents: 'none' } : { opacity: 1 }}
    >
      {/* Soft pulsing ambient glow behind the name */}
      <div
        aria-hidden
        className="absolute w-[560px] h-[560px] rounded-full blur-[140px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,26,60,.20), transparent 70%)',
          animation: shown ? 'introGlow 2.6s ease-in-out infinite' : undefined,
        }}
      />

      <div className="relative flex flex-col items-center">
        <div
          className="font-mono text-[11px] tracking-[0.35em] text-[var(--red)] mb-4 transition-all duration-700"
          style={{
            opacity: shown ? 1 : 0,
            transform: shown ? 'translateY(0)' : 'translateY(10px)',
          }}
        >
          PORTFOLIO
        </div>

        <h1 className="font-display text-white text-[clamp(28px,6.5vw,60px)] leading-none text-center flex flex-wrap justify-center">
          {NAME.split('').map((ch, i) => (
            <span
              key={i}
              className="inline-block transition-all"
              style={{
                opacity: shown ? 1 : 0,
                transform: shown ? 'translateY(0)' : 'translateY(28px)',
                transitionDuration: '650ms',
                transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)',
                transitionDelay: `${REVEAL_START + i * LETTER_STAGGER_MS}ms`,
              }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </h1>

        <div className="mt-5 h-[2px] w-[220px] bg-white/10 overflow-hidden">
          <div
            className="h-full bg-[var(--red)] transition-all ease-out"
            style={{
              width: stage === 'line' || stage === 'out' ? '100%' : '0%',
              transitionDuration: '700ms',
              boxShadow: '0 0 12px var(--red)',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes introGlow { 0%,100% { opacity: 0.7; transform: scale(1); } 50% { opacity: 1; transform: scale(1.08); } }
      `}</style>
    </div>
  );
}