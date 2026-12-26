const LETTERS = ['S', 'A', 'K', 'I', 'N', '3', '2'];

export default function Hero() {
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

      <div className="tape back" aria-hidden="true">
        <div>
          <span>Dhaka, Bangladesh</span>
          <i>✦</i>
          <span>Problem Solver</span>
          <i>✦</i>
          <span>Dhaka, Bangladesh</span>
          <i>✦</i>
          <span>Problem Solver</span>
          <i>✦</i>
          <span>Dhaka, Bangladesh</span>
          <i>✦</i>
          <span>Problem Solver</span>
          <i>✦</i>
        </div>
        <div>
          <span>Dhaka, Bangladesh</span>
          <i>✦</i>
          <span>Problem Solver</span>
          <i>✦</i>
          <span>Dhaka, Bangladesh</span>
          <i>✦</i>
          <span>Problem Solver</span>
          <i>✦</i>
          <span>Dhaka, Bangladesh</span>
          <i>✦</i>
          <span>Problem Solver</span>
          <i>✦</i>
        </div>
      </div>

      <img src="/images/profile.png" alt="Md Showkotul Islam" />

      <div className="tape front" aria-hidden="true">
        <div>
          <span>Md Showkotul Islam</span>
          <i>✦</i>
          <span>Vibe Coder</span>
          <i>✦</i>
          <span>Md Showkotul Islam</span>
          <i>✦</i>
          <span>Vibe Coder</span>
          <i>✦</i>
          <span>Md Showkotul Islam</span>
          <i>✦</i>
          <span>Vibe Coder</span>
          <i>✦</i>
        </div>
        <div>
          <span>Md Showkotul Islam</span>
          <i>✦</i>
          <span>Vibe Coder</span>
          <i>✦</i>
          <span>Md Showkotul Islam</span>
          <i>✦</i>
          <span>Vibe Coder</span>
          <i>✦</i>
          <span>Md Showkotul Islam</span>
          <i>✦</i>
          <span>Vibe Coder</span>
          <i>✦</i>
        </div>
      </div>
    </header>
  );
}
