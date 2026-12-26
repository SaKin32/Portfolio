import { useEffect, useRef } from 'react';

type Word = { t: string; hl: boolean };

// *text* marks a red highlighted phrase.
function parseWords(text: string): Word[] {
  let hl = false;
  return text.split(' ').map((raw) => {
    const open = raw.startsWith('*');
    const close = raw.endsWith('*') && raw.length > 1;
    if (open) hl = true;
    const word = { t: raw.replace(/\*/g, ''), hl };
    if (close) hl = false;
    return word;
  });
}

const LEFT = parseWords(
  'I’m *Md Showkotul Islam* — a CSE undergrad from Dhaka who builds for the web. I take rough ideas and shape them into fast, clean products people actually enjoy using.'
);

const RIGHT = parseWords(
  'My work sits where design meets logic: React and TypeScript on the front, sharp problem solving behind it. I care about details, speed, and *interfaces that feel alive.*'
);

function lightWords(
  refs: (HTMLSpanElement | null)[],
  progress: number
) {
  const p = Math.max(0, Math.min(1, progress));
  const lit = Math.round(p * refs.length);
  refs.forEach((w, i) => {
    if (w) w.classList.toggle('lit', i < lit);
  });
}

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const strongRef = useRef<HTMLElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const leftRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const rightRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      lightWords(leftRefs.current, 1);
      lightWords(rightRefs.current, 1);
      return;
    }

    let rafId = 0;
    const update = () => {
      const sec = sectionRef.current;
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));

      // BUILDER grows from small to large on scroll, plus a slight side drift
      if (strongRef.current) {
        const grow = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.72)));
        const shift = (progress - 0.5) * 140;
        strongRef.current.style.setProperty('--x', `${shift.toFixed(1)}px`);
        strongRef.current.style.setProperty('--s', (0.4 + grow * 0.6).toFixed(3));
      }

      // Subtle zoom on portrait
      if (imgRef.current) {
        const zoom = 1 + progress * 0.04;
        imgRef.current.style.setProperty('--z', zoom.toFixed(3));
      }

      // Scroll-linked text reveal: left side lights first, right side follows
      const box = boxRef.current;
      if (box) {
        const br = box.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (vh * 0.92 - br.top) / (vh * 0.62)));
        lightWords(leftRefs.current, p * 1.25);
        lightWords(rightRefs.current, p * 1.25 - 0.22);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="dark" id="about" ref={sectionRef}>
      <strong ref={strongRef}>BUILDER</strong>

      <div className="builder-box" ref={boxRef}>
        <p className="side left">
          {LEFT.map((w, i) => (
            <span
              key={i}
              ref={(el) => {
                leftRefs.current[i] = el;
              }}
              className={w.hl ? 'w hl' : 'w'}
            >
              {w.t}{' '}
            </span>
          ))}
        </p>

        <div className="builder-shot">
          <img
            ref={imgRef}
            src="/images/builder.webp"
            alt="Md Showkotul Islam"
          />
        </div>

        <p className="side right">
          {RIGHT.map((w, i) => (
            <span
              key={i}
              ref={(el) => {
                rightRefs.current[i] = el;
              }}
              className={w.hl ? 'w hl' : 'w'}
            >
              {w.t}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
