import { motion } from 'framer-motion';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="relative z-10 px-[6vw] py-[90px] overflow-hidden">
      {/* About: slow drifting glow — its own distinct ambient animation */}
      <motion.div
        aria-hidden
        className="absolute w-[420px] h-[420px] rounded-full blur-[110px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,26,60,.16), transparent 70%)', top: '-10%', left: '10%' }}
        animate={{ x: [0, 90, -30, 0], y: [0, -50, 40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Reveal dir="up">
        <div className="font-mono text-xs text-[var(--red)] tracking-[0.1em] inline-flex items-center gap-2 mb-3.5">
          <span className="w-[7px] h-[7px] rounded-full bg-[var(--red)] shadow-[0_0_8px_var(--red)]" />
          ABOUT
        </div>
      </Reveal>
      <Reveal dir="up" delay={0.05}>
        <h2 className="font-display font-extrabold text-[clamp(28px,4vw,44px)] mb-10">Who I am</h2>
      </Reveal>

      <Reveal dir="left">
        <div className="max-w-[720px] space-y-3.5 text-[var(--gray)] text-[14.5px] leading-[1.85]">
          <p>
            I'm Md Showkotul Islam — a Computer Science &amp; Engineering undergrad at
            Bangladesh University of Business &amp; Technology (BUBT), spending most of my
            time on the frontend: shaping clean, animated, real-world interfaces.
          </p>
          <p>
            Backend is the next thing I'm picking up, piece by piece, while problem-solving
            stays a steady habit on the side through competitive programming.
          </p>
          <p>
            What I enjoy most is taking a rough idea and shipping it as something people can
            actually use — from university utility systems to algorithm visualizers — and
            trying to get a little better at that every time, insha'Allah.
          </p>
        </div>
      </Reveal>
    </section>
  );
}