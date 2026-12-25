import { useEffect, useRef } from 'react';

const STATEMENT =
  'I’m Md Showkotul Islam, a CSE undergrad who turns rough ideas into things people can actually use.';

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const strongRef = useRef<HTMLElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      wordRefs.current.forEach((w) => w?.classList.add('lit'));
      return;
    }

    let rafId = 0;
    const update = () => {
      const sec = sectionRef.current;
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));

      // Horizontal parallax on BUILDER
      if (strongRef.current) {
        const shift = (progress - 0.5) * 140;
        strongRef.current.style.setProperty('--x', `${shift.toFixed(1)}px`);
      }

      // Subtle zoom on portrait
      if (imgRef.current) {
        const zoom = 0.96 + progress * 0.14;
        imgRef.current.style.setProperty('--z', zoom.toFixed(3));
      }

      // Progressive word lighting
      const words = wordRefs.current;
      const litCount = Math.round(Math.min(1, progress * 1.45) * words.length);
      words.forEach((w, i) => {
        if (!w) return;
        w.classList.toggle('lit', i < litCount);
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const words = STATEMENT.split(' ');

  return (
    <section className="dark" id="about" ref={sectionRef}>
      <p>
        {words.map((word, i) => (
          <span
            key={i}
            ref={(el) => {
              wordRefs.current[i] = el;
            }}
            className="w"
          >
            {word}{' '}
          </span>
        ))}
      </p>
      <strong ref={strongRef}>BUILDER</strong>
      <img ref={imgRef} src="/images/profile.png" alt="Md Showkotul Islam" />
    </section>
  );
}
