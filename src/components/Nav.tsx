import { useEffect, useState } from 'react';

type Mode = 'idle' | 'scroll' | 'off';

const SCROLL_DELAY = 900;
const HIDE_DELAY = 1100;

const SECTIONS = ['top', 'work', 'about', 'skills', 'education', 'contact'] as const;

export default function Nav() {
  const [mode, setMode] = useState<Mode>('off');
  const [active, setActive] = useState<string>('top');

  // Show while the mouse moves or while scrolling. Vanish when the cursor stops.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMode('idle');
      return;
    }

    let scrollTimer = 0;
    let hideTimer = 0;
    let scrolling = false;

    const onScroll = () => {
      scrolling = true;
      window.clearTimeout(scrollTimer);
      window.clearTimeout(hideTimer);
      setMode((m) => (m === 'scroll' ? m : 'scroll'));
      scrollTimer = window.setTimeout(() => {
        scrolling = false;
        setMode('off');
      }, SCROLL_DELAY);
    };

    const onMove = () => {
      if (scrolling) return;
      setMode((m) => (m === 'idle' ? m : 'idle'));
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        if (!scrolling) setMode('off');
      }, HIDE_DELAY);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('touchstart', onMove, { passive: true });
    window.addEventListener('keydown', onMove, { passive: true });

    return () => {
      window.clearTimeout(scrollTimer);
      window.clearTimeout(hideTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onScroll);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('touchstart', onMove);
      window.removeEventListener('keydown', onMove);
    };
  }, []);

  // Highlight the section that is on screen.
  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.45;
      let current: string = SECTIONS[0];
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) current = 'contact';
      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <nav className={mode}>
      <a href="#top" className={active === 'top' ? 'active' : undefined}>
        <b>SAKIN</b>
      </a>
      <a href="#work" className={active === 'work' ? 'active' : undefined}>
        Work
      </a>
      <a href="#about" className={active === 'about' ? 'active' : undefined}>
        About
      </a>
      <a href="#skills" className={active === 'skills' ? 'active' : undefined}>
        Skills
      </a>
      <a href="#education" className={active === 'education' ? 'active' : undefined}>
        Education
      </a>
      <a className={`btn${active === 'contact' ? ' active' : ''}`} href="#contact">
        Let’s talk
      </a>
    </nav>
  );
}
