import { useEffect, useRef } from 'react';

interface IntroProps {
  onDone: () => void;
}

const LAYERS = [
  'Background',
  'SAKIN32',
  'Portrait',
  'Tape: info',
  'Tape: name',
  'Buttons',
];

const CURSORS = [
  { name: 'Sakin', color: '#2447f5' },
  { name: 'Design', color: '#e83e8c' },
  { name: 'Code', color: '#0f9d6b' },
  { name: 'Motion', color: '#e8a200' },
  { name: 'Type', color: '#d93025' },
  { name: 'UI', color: '#7b3fe4' },
];

export default function Intro({ onDone }: IntroProps) {
  const finishedRef = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const body = document.body;

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      // Ensure everything inside hero is revealed
      document.querySelectorAll('.hero > *, .hero h1 span, .fnav').forEach((el) => {
        el.classList.add('on');
      });
      body.classList.remove('wait', 'building', 'zoom');
      onDone();
    };

    if (reduce) {
      finish();
      return;
    }

    body.classList.add('building', 'wait');

    const timers: number[] = [];
    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
      return id;
    };

    const layerEls = Array.from(document.querySelectorAll<HTMLElement>('.ed .l p'));
    const curEls = Array.from(document.querySelectorAll<HTMLElement>('.cur'));
    const selEl = document.querySelector<HTMLElement>('.sel');
    const heroEl = document.querySelector<HTMLElement>('.hero');
    const h1 = heroEl?.querySelector<HTMLElement>('h1');
    const h1Spans = Array.from(heroEl?.querySelectorAll<HTMLElement>('h1 span') ?? []);
    const imgEl = heroEl?.querySelector<HTMLElement>(':scope > img');
    const typeEl = heroEl?.querySelector<HTMLElement>('.type');
    const tapeBack = heroEl?.querySelector<HTMLElement>('.tape.back');
    const tapeFront = heroEl?.querySelector<HTMLElement>('.tape.front');
    const ctaEl = heroEl?.querySelector<HTMLElement>('.cta');
    const fnavEl = heroEl?.querySelector<HTMLElement>('.fnav');

    const setSel = (el: HTMLElement | null | undefined) => {
      if (!selEl || !el) return;
      const r = el.getBoundingClientRect();
      selEl.style.left = `${r.left}px`;
      selEl.style.top = `${r.top}px`;
      selEl.style.width = `${r.width}px`;
      selEl.style.height = `${r.height}px`;
    };

    const markLayer = (idx: number) => {
      layerEls.forEach((p, i) => {
        if (i <= idx) p.classList.add('on');
        p.classList.toggle('now', i === idx);
      });
    };

    const moveCur = (i: number, left: string, top: string) => {
      const c = curEls[i];
      if (!c) return;
      c.style.left = left;
      c.style.top = top;
    };

    const onHeroClick = () => {
      if (finishedRef.current) return;
      timers.forEach(clearTimeout);
      body.classList.add('zoom');
      schedule(finish, 900);
    };

    heroEl?.addEventListener('click', onHeroClick);

    // Phase 0: Reveal editor workspace
    schedule(() => {
      body.classList.remove('wait');
      markLayer(0);
      moveCur(0, '28%', '32%');
      moveCur(1, '68%', '28%');
      moveCur(2, '64%', '66%');
      moveCur(3, '32%', '62%');
      moveCur(4, '45%', '38%');
      moveCur(5, '58%', '76%');
    }, 180);

    // Phase 1: Drop in SAKIN32 letters one by one
    schedule(() => {
      markLayer(1);
      h1?.classList.add('on');
      setSel(h1);
      moveCur(4, '50%', '30%');
      h1Spans.forEach((sp, i) => {
        schedule(() => sp.classList.add('on'), i * 70);
      });
    }, 650);

    // Phase 2: Portrait + role text
    schedule(() => {
      markLayer(2);
      imgEl?.classList.add('on');
      typeEl?.classList.add('on');
      setSel(imgEl);
      moveCur(0, '52%', '54%');
      moveCur(1, '34%', '46%');
    }, 1350);

    // Phase 3: Back marquee tape
    schedule(() => {
      markLayer(3);
      tapeBack?.classList.add('on');
      setSel(tapeBack);
      moveCur(2, '72%', '60%');
    }, 1800);

    // Phase 4: Front marquee tape
    schedule(() => {
      markLayer(4);
      tapeFront?.classList.add('on');
      setSel(tapeFront);
      moveCur(3, '26%', '70%');
    }, 2200);

    // Phase 5: Buttons & fake nav inside canvas
    schedule(() => {
      markLayer(5);
      ctaEl?.classList.add('on');
      fnavEl?.classList.add('on');
      setSel(ctaEl);
      moveCur(5, '51%', '77%');
    }, 2580);

    // Phase 6: Zoom cleanly into live hero
    schedule(() => {
      body.classList.add('zoom');
    }, 3150);

    schedule(() => {
      finish();
    }, 4450);

    return () => {
      timers.forEach(clearTimeout);
      heroEl?.removeEventListener('click', onHeroClick);
      body.classList.remove('wait', 'building', 'zoom');
    };
  }, [onDone]);

  return (
    <>
      <div className="ed" aria-hidden="true">
        <div className="top">
          <b>
            ▣&nbsp; Portfolio / <span>Hero</span>
          </b>
          <span className="tools">➤ &nbsp;# &nbsp;▢ &nbsp;✎ &nbsp;T &nbsp;○</span>
          <span className="av">
            <em style={{ background: '#2447f5' }}>S</em>
            <em style={{ background: '#e83e8c' }}>D</em>
            <em style={{ background: '#0f9d6b' }}>C</em>
            <em style={{ background: '#e8a200' }}>M</em>
            <button type="button">Share</button>
          </span>
        </div>
        <div className="side l">
          <small>Layers</small>
          {LAYERS.map((name) => (
            <p key={name}>{name}</p>
          ))}
        </div>
        <div className="side r">
          <small>Design</small>
          <p>W 1440</p>
          <p>H 900</p>
          <small>Fill</small>
          <p>
            <i />
            #2447F5
          </p>
          <small>Text</small>
          <p>Unbounded 900</p>
        </div>
      </div>

      {CURSORS.map((c) => (
        <div
          key={c.name}
          className="cur"
          aria-hidden="true"
          style={{ '--c': c.color } as React.CSSProperties}
        >
          <span>{c.name}</span>
        </div>
      ))}

      <div className="sel" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="lbl" aria-hidden="true">
        Hero — Desktop
      </div>
    </>
  );
}
