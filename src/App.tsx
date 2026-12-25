import { useCallback, useEffect } from 'react';
import Intro from './components/Intro';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import Nav from './components/Nav';
import Hero from './components/Hero';
import MarqueeBand from './components/MarqueeBand';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';

export default function App() {
  const handleIntroDone = useCallback(() => {
    // Trigger heading clip reveals that might already be in view
    document.querySelectorAll('section h2, footer h2').forEach((h) => {
      const r = h.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95) h.classList.add('show');
    });
  }, []);

  // Scroll progress bar (--p)
  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, window.scrollY / max));
      doc.style.setProperty('--p', p.toFixed(4));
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

  // Clip-reveal section headings & .rv elements as they enter viewport
  useEffect(() => {
    const headings = document.querySelectorAll('section:not(#education) h2, footer h2');
    const reveals = document.querySelectorAll('.rv');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.matches('h2')) entry.target.classList.add('show');
            if (entry.target.matches('.rv')) entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    headings.forEach((el) => io.observe(el));
    reveals.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  return (
    <>
      <div id="top" />
      <Intro onDone={handleIntroDone} />
      <ScrollProgress />
      <CustomCursor />
      <Nav />
      <Hero />
      <MarqueeBand />
      <Projects />
      <About />
      <Skills />
      <Education />
      <Contact />
    </>
  );
}
