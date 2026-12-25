import { useEffect, useState } from 'react';

const ROLES = [
  'Frontend Developer',
  'Problem Solver',
  'UI & Motion Builder',
  'CSE Student @ BUBT',
];

const LETTERS = ['S', 'A', 'K', 'I', 'N', '3', '2'];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [text, setText] = useState(ROLES[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const full = ROLES[roleIdx];
    let delay = deleting ? 45 : 85;

    if (!deleting && text === full) {
      delay = 1800;
    } else if (deleting && text === '') {
      delay = 320;
    }

    const t = window.setTimeout(() => {
      if (!deleting && text === full) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setRoleIdx((prev) => (prev + 1) % ROLES.length);
      } else {
        setText(
          deleting
            ? full.slice(0, text.length - 1)
            : full.slice(0, text.length + 1)
        );
      }
    }, delay);

    return () => clearTimeout(t);
  }, [text, deleting, roleIdx]);

  return (
    <header className="hero">
      {/* Fake navbar shown inside the Figma canvas during the intro */}
      <nav className="fnav" aria-hidden="true">
        <span>
          <b>SAKIN</b>
        </span>
        <span>Work</span>
        <span>About</span>
        <span>Skills</span>
        <span>Education</span>
        <span className="btn">Let’s talk</span>
      </nav>

      <h1 aria-label="SAKIN32">
        {LETTERS.map((ch, i) => (
          <span
            key={ch + i}
            aria-hidden="true"
            style={{ '--i': i } as React.CSSProperties}
          >
            {ch}
          </span>
        ))}
      </h1>

      <p className="type">
        &gt;_ <span id="typed">{text}</span>
      </p>

      <div className="tape back" aria-hidden="true">
        <div>
          <span>Dhaka, Bangladesh</span>
          <i>✦</i>
          <span>CSE @ BUBT</span>
          <i>✦</i>
          <span>Problem solver</span>
          <i>✦</i>
          <span>Dhaka, Bangladesh</span>
          <i>✦</i>
          <span>CSE @ BUBT</span>
          <i>✦</i>
          <span>Problem solver</span>
          <i>✦</i>
        </div>
        <div>
          <span>Dhaka, Bangladesh</span>
          <i>✦</i>
          <span>CSE @ BUBT</span>
          <i>✦</i>
          <span>Problem solver</span>
          <i>✦</i>
          <span>Dhaka, Bangladesh</span>
          <i>✦</i>
          <span>CSE @ BUBT</span>
          <i>✦</i>
          <span>Problem solver</span>
          <i>✦</i>
        </div>
      </div>

      <img src="/images/profile.png" alt="Md Showkotul Islam" />

      <div className="tape front" aria-hidden="true">
        <div>
          <span>Showkotul</span>
          <i>✦</i>
          <span>Developer</span>
          <i>✦</i>
          <span>Sakin</span>
          <i>✦</i>
          <span>Showkotul</span>
          <i>✦</i>
          <span>Developer</span>
          <i>✦</i>
          <span>Sakin</span>
          <i>✦</i>
        </div>
        <div>
          <span>Showkotul</span>
          <i>✦</i>
          <span>Developer</span>
          <i>✦</i>
          <span>Sakin</span>
          <i>✦</i>
          <span>Showkotul</span>
          <i>✦</i>
          <span>Developer</span>
          <i>✦</i>
          <span>Sakin</span>
          <i>✦</i>
        </div>
      </div>

      <div className="cta">
        <a className="btn" href="#work">
          View work
        </a>
        <a
          className="btn"
          href="https://github.com/SaKin32"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        <a
          className="btn"
          href="https://codeforces.com/profile/Comando_32"
          target="_blank"
          rel="noreferrer"
        >
          Codeforces
        </a>
      </div>
    </header>
  );
}
