import { useEffect, useRef, useState } from 'react';

type FeaturedProject = {
  num: string;
  title: string;
  desc: string;
  stack: string;
  repo: string;
  variant: 'c0' | 'c1' | 'c2';
  top: number;
};

type MoreProject = {
  title: string;
  stack: string;
  repo: string;
};

const FEATURED: FeaturedProject[] = [
  {
    num: '01',
    title: 'Clash of Pens',
    desc: 'Physics-based 2D pen fighting game with a 3-tier AI player.',
    stack: 'Python · Pygame-CE · Pymunk',
    repo: 'SaKin32/Clash_of_pens',
    variant: 'c0',
    top: 90,
  },
  {
    num: '02',
    title: 'Decodify: Frostbound Castle',
    desc: 'Hackathon platformer with crumbling ice, falling icicles and snow.',
    stack: 'TypeScript · Phaser 3 · Vite',
    repo: 'SaKin32/Decode_December_Hackathon_2026',
    variant: 'c1',
    top: 102,
  },
  {
    num: '03',
    title: 'BUP Energy Optimizer',
    desc: 'Campus microgrid optimizer using an LLM and a linear programming solver.',
    stack: 'Python · SciPy · LLM',
    repo: 'SaKin32/BUP_CSE_Fest_2026_Hackathon',
    variant: 'c2',
    top: 114,
  },
  {
    num: '04',
    title: 'GeoResQ-Sync',
    desc: 'Disaster coordinator that finds the nearest volunteers within 5km.',
    stack: 'MySQL · Spatial GIS · HTML',
    repo: 'SaKin32/GeoResQ-Sync',
    variant: 'c0',
    top: 126,
  },
  {
    num: '05',
    title: 'Gridwise DB',
    desc: 'Database for campus microgrid scheduling, with triggers and BCNF.',
    stack: 'SQL · RDBMS',
    repo: 'SaKin32/Gridwise_db',
    variant: 'c1',
    top: 138,
  },
  {
    num: '06',
    title: 'Shell Tris',
    desc: 'Tetris written in pure Bash, in 24-bit colour.',
    stack: 'Bash · Shell',
    repo: 'SaKin32/Shell_Tris',
    variant: 'c2',
    top: 150,
  },
];

const MORE_WORK: MoreProject[] = [
  {
    title: 'DSA Linked List Visualizer',
    stack: 'JavaScript',
    repo: 'SaKin32/DSA_link_list_visualizer',
  },
  {
    title: 'Room Management System',
    stack: 'C++',
    repo: 'SaKin32/University_Room_Management_System',
  },
  {
    title: 'Byte City AI Hackathon',
    stack: 'Python · AI',
    repo: 'SaKin32/Byte_City-AI_Hackathon_26',
  },
  {
    title: 'Agentic AI Mock',
    stack: 'Python',
    repo: 'SaKin32/Agentic_AI_Hackathon_Mock',
  },
  {
    title: 'ICT Fest Preliminary',
    stack: 'Python · Docker',
    repo: 'SaKin32/ICT_Fest_Hackathon_Preliminary',
  },
  {
    title: 'Jobs Tracker',
    stack: 'Frontend',
    repo: 'SaKin32/Assignment01-Jobs-Tracker',
  },
  {
    title: 'GitHub Issue Tracker',
    stack: 'Frontend',
    repo: 'SaKin32/Assignment02-Github_Issue_Tracker',
  },
  {
    title: 'ToolVault',
    stack: 'Frontend',
    repo: 'SaKin32/Assignment03-toolvault',
  },
];

export default function Projects() {
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [peek, setPeek] = useState<{
    on: boolean;
    x: number;
    y: number;
    title: string;
    repo: string;
    imgFailed: boolean;
  }>({ on: false, x: 0, y: 0, title: '', repo: '', imgFailed: false });

  // Scale down and subtly dim sticky cards as the next card stacks over them
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let rafId = 0;
    const update = () => {
      const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) {
          card.style.scale = '1';
          card.style.filter = '';
          return;
        }
        const rect = card.getBoundingClientRect();
        const nextRect = next.getBoundingClientRect();
        const overlap = Math.max(0, Math.min(1, (rect.bottom - nextRect.top) / rect.height));
        card.style.scale = String(1 - overlap * 0.06);
        card.style.filter = overlap > 0 ? `brightness(${1 - overlap * 0.14})` : '';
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

  return (
    <>
      <section id="work">
        <h2>
          Selected<span>projects</span>
        </h2>

        {FEATURED.map((p, idx) => {
          const url = `https://github.com/${p.repo}`;
          const og = `https://opengraph.githubassets.com/1/${p.repo}`;
          return (
            <article
              key={p.repo}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`card ${p.variant}`}
              style={{ top: `${p.top}px` }}
            >
              <div className="info">
                <b>
                  {p.num}
                  <small>/06</small>
                </b>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <p className="s">{p.stack}</p>
                <a className="btn" href={url} target="_blank" rel="noreferrer">
                  View source
                </a>
                <p className="url">github.com/{p.repo}</p>
              </div>
              <a className="shot" href={url} target="_blank" rel="noreferrer">
                <span>{p.title}</span>
                <img
                  src={og}
                  alt={p.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </a>
            </article>
          );
        })}
      </section>

      <section>
        <h2>
          More<span>work</span>
        </h2>

        {MORE_WORK.map((p) => {
          const url = `https://github.com/${p.repo}`;
          return (
            <a
              key={p.repo}
              className="row"
              href={url}
              target="_blank"
              rel="noreferrer"
              onPointerEnter={(e) =>
                setPeek({
                  on: true,
                  x: e.clientX,
                  y: e.clientY,
                  title: p.title,
                  repo: p.repo,
                  imgFailed: false,
                })
              }
              onPointerMove={(e) =>
                setPeek((prev) =>
                  prev.on ? { ...prev, x: e.clientX, y: e.clientY } : prev
                )
              }
              onPointerLeave={() => setPeek((prev) => ({ ...prev, on: false }))}
            >
              <h3>{p.title}</h3>
              <span>{p.stack}</span>
              <em>↗</em>
            </a>
          );
        })}
      </section>

      <div
        className={`peek${peek.on ? ' on' : ''}`}
        aria-hidden="true"
        style={{
          left: `${peek.x}px`,
          top: `${peek.y}px`,
        }}
      >
        <span>{peek.title}</span>
        {peek.repo && !peek.imgFailed && (
          <img
            src={`https://opengraph.githubassets.com/1/${peek.repo}`}
            alt=""
            onError={() => setPeek((prev) => ({ ...prev, imgFailed: true }))}
          />
        )}
      </div>
    </>
  );
}
