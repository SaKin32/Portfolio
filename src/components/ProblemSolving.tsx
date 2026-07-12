import { useEffect, useState } from 'react';
import Reveal from './Reveal';

interface CfStats { rating: number | string; maxRating: number | string; rank: string; }

function titleCase(s: string) {
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function ProblemSolving() {
  const [cf, setCf] = useState<CfStats>({ rating: '—', maxRating: '—', rank: '' });
  const [cfLoading, setCfLoading] = useState(true);

  useEffect(() => {
    fetch('https://codeforces.com/api/user.info?handles=Comando_32')
      .then((r) => r.json())
      .then((infoData) => {
        if (infoData.status !== 'OK') throw new Error('cf info fail');
        const u = infoData.result[0];
        setCf({
          rating: u.rating ?? 'Unrated',
          maxRating: u.maxRating ?? '—',
          rank: u.rank ? titleCase(u.rank) : 'Unrated',
        });
      })
      .catch(() => setCf({ rating: '—', maxRating: '—', rank: '' }))
      .finally(() => setCfLoading(false));
  }, []);

  const title = cf.rank ? `Codeforces ${cf.rank}` : 'Codeforces';

  return (
    <section id="problem-solving" className="relative z-10 px-[6vw] py-[90px] overflow-hidden">
      <Reveal dir="up">
        <h2 className="font-display font-extrabold text-[clamp(28px,4vw,44px)] mb-2">Problem solving activities</h2>
      </Reveal>
      <Reveal dir="up" delay={0.08}>
        <p className="text-[var(--gray)] text-sm mb-10">My competitive programming journey</p>
      </Reveal>

      <div className="max-w-[460px]">
        <Reveal dir="up">
          <div className="flex flex-col items-center text-center bg-[var(--panel)] border border-white/10 rounded-[10px] p-7 relative overflow-hidden transition-all hover:border-[var(--red)] hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(255,26,60,.12)]">

            <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-5">
              <img src="https://codeforces.org/s/0/favicon-96x96.png" alt="Codeforces" className="w-16 h-16 icon-float" />
            </div>

            <h3 className={`font-semibold text-[18px] mb-3 leading-snug ${cfLoading ? 'skeleton' : ''}`}>{title}</h3>

            <p className="text-[var(--gray)] text-[13px] leading-[1.7] mb-5">
              Peak rating: <span className="text-[var(--red)] font-medium">{cf.maxRating}</span> · Current rating:{' '}
              <span className="text-[var(--red)] font-medium">{cf.rating}</span> — steadily leveling up algorithmic
              problem solving skills. Check the profile below for the exact solved count.
            </p>

            <a
              href="https://codeforces.com/profile/Comando_32"
              target="_blank"
              rel="noreferrer"
              className="text-[12.5px] font-mono font-medium px-4 py-2 rounded-lg bg-[var(--red)] text-white hover:brightness-110 transition-[filter]"
            >
              Comando_32
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}