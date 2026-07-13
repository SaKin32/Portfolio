import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useTyping } from '../hooks/useTyping';

const ROLES = [
  'Frontend Developer',
  'React Developer',
  'Computer Science Student',
  'Backend Learner',
  'Competitive Programmer',
  'Problem Solver',
  'Tech Explorer',
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero({ revealed }: { revealed: boolean }) {
  const typed = useTyping(ROLES, revealed);
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-linked animation: as the user scrolls down through the Hero
  // section, the text drifts up + fades, and the image drifts the other
  // way at a different speed for a subtle parallax feel. This updates
  // live with scroll position (not a one-time entrance animation).
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={sectionRef} id="home" className="relative min-h-[92vh] flex items-center overflow-hidden">
      {/* Decorative scroll-linked glow — moves/fades continuously with scroll
          position, kept separate from the entrance-animated content below
          so the original entrance animation stays exactly as it was. */}
      <motion.div
        aria-hidden
        className="absolute w-[520px] h-[520px] rounded-full blur-[130px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(255,26,60,.16), transparent 70%)',
          top: '15%',
          left: '10%',
          y: textY,
          opacity: textOpacity,
        }}
      />
      <div className="relative z-10 w-full lg:w-1/2 pl-[6vw] pr-[4vw] py-16">
        {/* Simple centered profile photo for mobile/tablet — the elaborate
            diagonal-panel photo below is desktop-only (lg+), so without this
            there'd be no photo at all on smaller screens. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={revealed ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease }}
          className="lg:hidden w-[150px] h-[150px] sm:w-[180px] sm:h-[180px] mx-auto mb-6 rounded-full overflow-hidden border-2 border-[var(--red)] shadow-[0_0_30px_rgba(255,26,60,.35)]"
        >
          <img
            src="/images/profile.png"
            alt="Md Showkotul Islam"
            className="w-full h-full object-cover object-top"
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 420 }}
          animate={revealed ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1.8, delay: 0.2, ease }}
          className="max-w-[660px]"
        >
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={revealed ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="inline-flex items-center gap-2 font-mono text-xs text-[var(--red)] tracking-[0.08em] mb-4"
          >
          </motion.div>

          <h1 className="font-display font-extrabold leading-[1.18] text-[clamp(28px,4.6vw,64px)]">
            <motion.span
              initial={{ opacity: 0, x: 140 }}
              animate={revealed ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1.1, delay: 2.0, ease }}
              className="block overflow-hidden"
            >
              Hi, I'm
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 140 }}
              animate={revealed ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1.1, delay: 2.8, ease }}
              className="block overflow-hidden text-[var(--red)] whitespace-nowrap"
            >
              Md Showkotul Islam
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={revealed ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 4.1 }}
            className="mt-4 text-[clamp(15px,2vw,19px)] text-[var(--gray)] min-h-[28px]"
          >
            {typed}
            <span className="text-[var(--red)] animate-pulse">|</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={revealed ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 4.25, ease }}
            className="mt-6 text-[var(--gray)] text-[14.5px] leading-[1.6] max-w-[520px] text-left normal-case"
          >
            A dedicated Computer Science &amp; Engineering student focused on engineering clean, highly efficient, and modern digital solutions. I specialize in building smooth, user-focused web experiences with React and Tailwind CSS, while expanding my expertise in backend systems and architecture. Driven by deep structural optimization, I consistently sharpen my analytical execution and competitive edge through rigorous problem-solving.
          </motion.p>

          <div className="flex gap-3.5 mt-8 flex-wrap">
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={revealed ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 4.45, ease }}
              className="px-6 py-3 text-[13px] font-semibold bg-[var(--red)] text-[#0a0a0a] rounded-sm hover:shadow-[0_0_24px_rgba(255,26,60,.5)] transition-shadow"
            >
              Contact With Me
            </motion.a>
          </div>

          <div className="flex gap-5 mt-7 items-center">
            <SocialIcon href="https://github.com/SaKin32" title="GitHub"
              src="https://cdn.simpleicons.org/github/FFFFFF" revealed={revealed} delay={4.75} />
            <SocialIcon href="https://www.facebook.com/showkotul.islam.16" title="Facebook"
              src="https://cdn.simpleicons.org/facebook/1877F2" revealed={revealed} delay={4.85} />
            <SocialIcon href="https://www.instagram.com/s___a___k___i__n__32/" title="Instagram"
              src="https://cdn.simpleicons.org/instagram/E4405F" revealed={revealed} delay={4.95} />
            <SocialIcon href="https://x.com/SaKin_32" title="X (Twitter)"
              src="https://cdn.simpleicons.org/x/FFFFFF" revealed={revealed} delay={5.05} />
            <SocialIcon href="https://discord.com/users/1158131329016283187" title="Discord"
              src="https://cdn.simpleicons.org/discord/5865F2" revealed={revealed} delay={5.15} />
            <SocialIcon href="mailto:mdshowkotulislam32@gmail.com" title="Email"
              src="https://cdn.simpleicons.org/gmail/EA4335" revealed={revealed} delay={5.25} />
          </div>
        </motion.div>
      </div>

      <div className="hidden lg:block absolute top-0 right-0 w-1/2 h-full overflow-hidden">
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={revealed ? { x: '0%', opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'var(--red)',
            clipPath: 'polygon(58% 0%, 74% 0%, 40% 100%, 24% 100%)',
          }}
        />
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={revealed ? { x: '0%', opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background: '#c7c7c7',
            clipPath: 'polygon(76% 0%, 92% 0%, 58% 100%, 42% 100%)',
          }}
        />

        <motion.div
          initial={{ y: '-100%' }}
          animate={revealed ? { y: '0%' } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease }}
          className="absolute inset-0 z-[8] pointer-events-none"
          style={{
            background: '#0a0a0a',
            clipPath: 'polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)',
          }}
        />

        <motion.img
          src="/images/profile.png"
          alt="Md Showkotul Islam"
          initial={{ x: 640 }}
          animate={revealed ? { x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5, ease }}
          className="relative z-10 w-full h-full object-cover object-top"
          style={{ clipPath: 'polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
        />

        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={revealed ? { y: '0%', opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.4, ease }}
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            background: 'var(--red)',
            clipPath: 'polygon(100% 52%, 100% 100%, 52% 100%)',
          }}
        />
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={revealed ? { y: '0%', opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.5, ease }}
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            background: '#7a0a12',
            clipPath: 'polygon(100% 70%, 100% 100%, 72% 100%)',
          }}
        />
      </div>
    </section>
  );
}

function SocialIcon({
  href, title, src, delay = 0, revealed, invert,
}: { href: string; title: string; src: string; delay?: number; revealed: boolean; invert?: boolean }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      title={title}
      initial={{ opacity: 0, y: 16, scale: 0.7 }}
      animate={revealed ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay, ease }}
      className="flex items-center justify-center hover:scale-[1.15] hover:drop-shadow-[0_0_10px_rgba(255,26,60,.5)] transition-all"
    >
      <img
        src={src}
        alt={title}
        className="w-[26px] h-[26px]"
        style={invert ? { filter: 'invert(1) brightness(1.4)' } : undefined}
      />
    </motion.a>
  );
}