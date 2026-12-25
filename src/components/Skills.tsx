import { useEffect, useRef } from 'react';

const GROUPS = [
  {
    title: 'Languages',
    desc: 'Core logic, speed & algorithmic problem solving',
    items: ['C', 'C++', 'JavaScript', 'TypeScript', 'Python', 'Bash'],
  },
  {
    title: 'Frontend & Motion',
    desc: 'High-contrast interactive interfaces built for 60fps',
    items: ['HTML5', 'CSS3', 'Tailwind CSS', 'React.js', 'Phaser 3', 'Vite'],
  },
  {
    title: 'Backend, DB & Tools',
    desc: 'Databases, deployment & collaborative workflows',
    items: ['MySQL', 'Spatial GIS', 'Firebase', 'Docker', 'SciPy', 'Git & GitHub'],
  },
];

export default function Skills() {
  const boxRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('pop');
          }
        });
      },
      { threshold: 0.25 }
    );

    boxRefs.current.forEach((box) => {
      if (box) observer.observe(box);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="blue" id="skills">
      <h2>
        Skills &amp;<span>tech stack</span>
      </h2>

      <div className="grid">
        {GROUPS.map((g, idx) => (
          <div
            key={g.title}
            ref={(el) => {
              boxRefs.current[idx] = el;
            }}
            className="box"
          >
            <h3>{g.title}</h3>
            <p>{g.desc}</p>
            <div>
              {g.items.map((item, i) => (
                <span
                  key={item}
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
