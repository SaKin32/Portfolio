import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'Education', id: 'education' },
  { label: 'Skills', id: 'skills' },
  { label: 'Problem Solving', id: 'problem-solving' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];
const ease = [0.16, 1, 0.3, 1] as const;
const IDLE_DELAY = 5000;

export default function Nav({ revealed }: { revealed: boolean }) {
  const [opened, setOpened] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 8) {
        setOpened(true);

        if (idleTimer.current) clearTimeout(idleTimer.current);
        idleTimer.current = setTimeout(() => {
          setOpened(false);
        }, IDLE_DELAY);
      } else {
        setOpened(false);
        if (idleTimer.current) clearTimeout(idleTimer.current);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, []);

  // Scrollspy: highlight whichever section's top has been scrolled past,
  // using a straightforward scroll-position check instead of
  // IntersectionObserver (whose narrow rootMargin band could get skipped
  // over section boundaries, especially near tall sections like Hero).
  useEffect(() => {
    const sections = LINKS.map((l) => ({ label: l.label, el: document.getElementById(l.id) })).filter(
      (s): s is { label: string; el: HTMLElement } => s.el !== null
    );

    if (sections.length === 0) return;

    const onScroll = () => {
      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = sections[0].label;
      for (const s of sections) {
        if (s.el.offsetTop <= probe) {
          current = s.label;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const show = revealed && opened;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, label: string, id: string) => {
    e.preventDefault();
    setActive(label);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.nav
      initial={{ backgroundColor: 'rgba(5,5,5,0)', borderColor: 'rgba(255,255,255,0)' }}
      animate={
        show
          ? { backgroundColor: '#050505', borderColor: 'rgba(255,255,255,0.1)' }
          : { backgroundColor: 'rgba(5,5,5,0)', borderColor: 'rgba(255,255,255,0)' }
      }
      transition={{ duration: 0.45, ease }}
      className="fixed top-0 left-0 right-0 z-40 max-w-[90vw] mx-auto mt-4 flex items-center justify-between px-8 py-4 border rounded-full overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, x: 90 }}
        animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: 90 }}
        transition={{ duration: 0.5, ease }}
        className="font-mono font-bold text-[15px] tracking-wide text-white"
      >
        Sakin<span className="text-[var(--red)]">32</span>
      </motion.div>

      <div className="flex gap-8 text-[13px] text-white">
        {LINKS.map((l, i) => (
          <motion.a
            key={l.id}
            href={`#${l.id}`}
            onClick={(e) => handleNavClick(e, l.label, l.id)}
            initial={{ opacity: 0, x: -90 }}
            animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: -90 }}
            transition={{ duration: 0.5, ease, delay: i * 0.03 }}
            whileTap={{ scale: 0.85 }}
            className="relative py-1 text-white hover:text-[var(--red)] transition-colors"
          >
            {l.label}
            {active === l.label && (
              <motion.span
                layoutId="navActivePill"
                className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[var(--red)] shadow-[0_0_8px_var(--red)]"
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              />
            )}
          </motion.a>
        ))}
      </div>
    </motion.nav>
  );
}