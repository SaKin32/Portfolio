import { motion } from 'framer-motion';
import Reveal from './Reveal';

const BASE = 'https://cdn.jsdelivr.net/npm/simple-icons@11/icons/';
const ease = [0.16, 1, 0.3, 1] as const;

interface ContactLink {
  href: string;
  label: string;
  icon?: string;
  bg: string;
  external?: boolean;
  isPhone?: boolean;
}

const LINKS: ContactLink[] = [
  { href: 'mailto:mdshowkotulislam32@gmail.com', label: 'Gmail', icon: BASE + 'gmail.svg', bg: '#D93025' },
  { href: 'https://github.com/SaKin32', label: 'GitHub', icon: BASE + 'github.svg', bg: '#1b1b1b', external: true },
  { href: 'https://www.facebook.com/showkotul.islam.16', label: 'Facebook', icon: BASE + 'facebook.svg', bg: '#1877F2', external: true },
  { href: 'https://www.instagram.com/s___a___k___i__n__32/', label: 'Instagram', icon: BASE + 'instagram.svg', bg: '#C0187A', external: true },
  { href: 'https://x.com/SaKin_32', label: 'X (Twitter)', icon: BASE + 'x.svg', bg: '#1a1a1a', external: true },
  { href: 'https://discord.com/users/1158131329016283187', label: 'Discord', icon: BASE + 'discord.svg', bg: '#5865F2', external: true },
  { href: 'tel:+8801873886337', label: '01873-886337', bg: '#25D366', isPhone: true },
];

function MailIllustration() {
  return (
    <div className="relative w-full max-w-[360px] aspect-square mx-auto">
      <motion.div
        className="absolute inset-0 rounded-full blur-[70px]"
        style={{ background: 'radial-gradient(circle, rgba(255,26,60,.28), transparent 70%)' }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.svg
        viewBox="0 0 200 140"
        className="absolute inset-0 w-full h-full p-10"
        style={{ overflow: 'visible' }}
        animate={{ y: [0, -14, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="6" y="10" width="188" height="120" rx="14" fill="none" stroke="var(--red)" strokeWidth="6"
          style={{ filter: 'drop-shadow(0 0 18px rgba(255,26,60,.55))' }} />
        <path d="M14 20 L100 90 L186 20" fill="none" stroke="var(--red)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"
          style={{ filter: 'drop-shadow(0 0 18px rgba(255,26,60,.55))' }} />
      </motion.svg>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 px-[6vw] py-[90px] overflow-hidden">
      <div className="grid md:grid-cols-2 gap-14 items-center">
        <Reveal dir="up">
          <div className="font-mono text-xs text-[var(--red)] tracking-[0.1em] inline-flex items-center gap-2 mb-3.5">
            <span className="w-[7px] h-[7px] rounded-full bg-[var(--red)] shadow-[0_0_8px_var(--red)]" />
            CONTACT
          </div>
          <h2 className="font-display font-extrabold text-[clamp(28px,4vw,44px)] mb-3.5">Contact Me</h2>
          <p className="text-[var(--gray)] text-base mb-6 max-w-[480px]">
            If you want to hire me, collaborate, or just talk CP and code — knock me anytime. I try to reply within 24 hours.
          </p>
          <a
            href="mailto:mdshowkotulislam32@gmail.com"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 400 }}
            className="block text-[clamp(15px,2vw,22px)] text-[var(--red)] mb-7 break-all hover:brightness-125 transition-[filter]"
          >
            mdshowkotulislam32@gmail.com
          </a>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {LINKS.map((l) => (
              <motion.a
                key={l.label}
                href={l.href}
                target={l.external ? '_blank' : undefined}
                rel={l.external ? 'noreferrer' : undefined}
                whileHover={{ y: -2, scale: 1.03 }}
                transition={{ duration: 0.2, ease }}
                className="flex items-center gap-2.5 px-4 py-3 rounded-lg text-[13.5px] font-medium text-white shadow-[0_4px_12px_rgba(0,0,0,.2)]"
                style={{ background: l.bg }}
              >
                {l.isPhone ? (
                  <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.5 21 3 13.5 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1L6.6 10.8z" />
                  </svg>
                ) : (
                  <img
                    src={l.icon}
                    alt=""
                    className="w-[16px] h-[16px]"
                    style={{ filter: 'brightness(0) invert(1)' }}
                  />
                )}
                {l.label}
              </motion.a>
            ))}
          </div>
        </Reveal>

        <Reveal dir="up" delay={0.1} className="hidden md:block">
          <MailIllustration />
        </Reveal>
      </div>

    {/* Premium & Professional Standard Footer */}
      <footer className="mt-28 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-[13px] text-[var(--gray)] opacity-40 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Md Showkotul Islam. All rights reserved.
          </p>
        </div>
        
        <div>
          <p className="text-[13px] text-[var(--gray)] opacity-60 tracking-tight text-center sm:text-right max-w-[360px] sm:max-w-none leading-relaxed">
            Thank you for visiting my portfolio. Let's collaborate and build something impactful together.
          </p>
        </div>
      </footer>
    </section>
  );
}