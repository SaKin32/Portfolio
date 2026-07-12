import { motion } from 'framer-motion';
import Reveal from './Reveal';

type EduItem = {
  period: string;
  title: string;
  place: string;
  desc: string;
};

const education: EduItem[] = [
  {
    period: '2020',
    title: 'Secondary School Certificate (SSC)',
    place: 'Shaheed Police Smrity College, Dhaka',
    desc: 'Completed SSC with a GPA of 5.00 in Science.',
  },
  {
    period: '2020 – 2022',
    title: 'Higher Secondary Certificate (HSC)',
    place: 'BCIC College, Dhaka',
    desc: 'Completed HSC with a GPA of 5.00 in Science.',
  },
  {
    period: '2025 – Present',
    title: 'B.Sc. Engineering in Computer Science & Engineering (CSE)',
    place: ' ',
    desc: 'Currently B.Sc.(Engg.) degree in CSE.',
  },
];

export default function Education() {
  return (
    <section id="education" className="relative z-10 px-[6vw] py-[90px] overflow-hidden">
      {/* Education: slow drifting glow — its own distinct ambient animation */}
      <motion.div
        aria-hidden
        className="absolute w-[420px] h-[420px] rounded-full blur-[110px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,26,60,.14), transparent 70%)', top: '10%', right: '5%' }}
        animate={{ x: [0, -80, 30, 0], y: [0, 50, -40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Reveal dir="up">
        <div className="font-mono text-xs text-[var(--red)] tracking-[0.1em] inline-flex items-center gap-2 mb-3.5">
          <span className="w-[7px] h-[7px] rounded-full bg-[var(--red)] shadow-[0_0_8px_var(--red)]" />
          EDUCATION
        </div>
      </Reveal>
      <Reveal dir="up" delay={0.05}>
        <h2 className="font-display font-extrabold text-[clamp(28px,4vw,44px)] mb-10">My education</h2>
      </Reveal>

      <div className="border-t border-white/10">
        {education.map((item, i) => (
          <Reveal key={item.title} dir="up" delay={i * 0.05}>
            <div className="grid grid-cols-1 md:grid-cols-[160px_1fr_1fr] gap-x-8 gap-y-2 py-7 border-b border-white/10">
              <div className="font-mono text-[13px] text-[var(--gray)]">{item.period}</div>
              <div>
                <h3 className="font-display font-bold text-[18px] leading-snug mb-1.5">{item.title}</h3>
                <p className="text-[13.5px] text-[var(--gray)]">
                  at <span className="font-medium text-white">{item.place}</span>
                </p>
              </div>
              <p className="text-[13.5px] text-[var(--gray)] leading-[1.75]">{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}