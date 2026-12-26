import { useCallback, useEffect } from 'react';
import Intro from './components/Intro';
import ScrollProgress from './components/ScrollProgress';
import Nav from './components/Nav';
import Hero from './components/Hero';
import MarqueeBand from './components/MarqueeBand';
import Projects from './components/Projects';
import About from './components/About';
import CPHistory from './components/CPHistory';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';

// Wrap each word of a heading so words can rise from below one after another
function splitWords(root: HTMLElement) {
  if (root.dataset.split) return;
  root.dataset.split = '1';
  let index = 0;
  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent ?? '';
      if (!text.trim()) return;
      const frag = document.createDocumentFragment();
      text.split(/(\s+)/).forEach((tok) => {
        if (!tok) return;
        if (/^\s+$/.test(tok)) {
          frag.appendChild(document.createTextNode(' '));
          return;
        }
        const outer = document.createElement('span');
        outer.className = 'wd';
        const inner = document.createElement('span');
        inner.className = 'wi';
        inner.textContent = tok;
        inner.style.setProperty('--i', String(index++));
        outer.appendChild(inner);
        frag.appendChild(outer);
      });
      node.parentNode?.replaceChild(frag, node);
      return;
    }
    if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(walk);
    }
  };
  Array.from(root.childNodes).forEach(walk);
}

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

  // Upward-rise reveal for big section headings & .rv elements as they enter viewport
  useEffect(() => {
    // Headings replay the word-by-word rise every time they enter the viewport.
    const headings = Array.from(
      document.querySelectorAll<HTMLElement>('section h2, footer h2')
    );
    headings.forEach(splitWords);
    const headingObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
            entry.target.classList.add('show');
          } else if (!entry.isIntersecting) {
            entry.target.classList.remove('show');
          }
        });
      },
      { threshold: [0, 0.25], rootMargin: '0px 0px -10% 0px' }
    );
    headings.forEach((h) => headingObserver.observe(h));

    const reveals = document.querySelectorAll('.rv');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach((el) => io.observe(el));

    return () => {
      headingObserver.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <>
      <div id="top" />
      <Intro onDone={handleIntroDone} />
      <ScrollProgress />
      <Nav />
      <Hero />
      <MarqueeBand />
      <Projects />
      <About />
      <CPHistory />
      <Skills />
      <Education />
      <Contact />
    </>
  );
}
