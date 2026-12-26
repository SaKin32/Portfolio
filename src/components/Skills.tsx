import { useEffect, useRef } from 'react';

type Skill = { name: string; icon: string };

const GROUPS: { title: string; items: Skill[] }[] = [
  {
    title: 'Frontend',
    items: [
      { name: 'HTML5', icon: '/logos/html5.svg' },
      { name: 'CSS3', icon: '/logos/css3.svg' },
      { name: 'JavaScript', icon: '/logos/javascript.svg' },
      { name: 'TypeScript', icon: '/logos/typescript.svg' },
      { name: 'React', icon: '/logos/react.svg' },
      { name: 'Next.js', icon: '/logos/nextdotjs.svg' },
      { name: 'Vite', icon: '/logos/vite.svg' },
      { name: 'React Query', icon: '/logos/reactquery.svg' },
      { name: 'Tailwind CSS', icon: '/logos/tailwindcss.svg' },
    ],
  },
  {
    title: 'Backend & APIs',
    items: [
      { name: 'Node.js', icon: '/logos/nodedotjs.svg' },
      { name: 'Express', icon: '/logos/express.svg' },
      { name: 'Python', icon: '/logos/python.svg' },
      { name: 'Django', icon: '/logos/django.svg' },
      { name: 'PHP', icon: '/logos/php.svg' },
      { name: 'Java', icon: '/logos/java.svg' },
    ],
  },
  {
    title: 'Databases',
    items: [
      { name: 'SQL / MySQL', icon: '/logos/mysql.svg' },
      { name: 'MongoDB', icon: '/logos/mongodb.svg' },
      { name: 'Firebase', icon: '/logos/firebase.svg' },
      { name: 'Supabase', icon: '/logos/supabase.svg' },
    ],
  },
  {
    title: 'Hosting & DevOps',
    items: [
      { name: 'Vercel', icon: '/logos/vercel.svg' },
      { name: 'Netlify', icon: '/logos/netlify.svg' },
      { name: 'Cloudflare', icon: '/logos/cloudflare.svg' },
      { name: 'Render', icon: '/logos/render.svg' },
      { name: 'Railway', icon: '/logos/railway.svg' },
      { name: 'Docker', icon: '/logos/docker.svg' },
      { name: 'GitHub Actions', icon: '/logos/githubactions.svg' },
    ],
  },
  {
    title: 'Tools & Workflow',
    items: [
      { name: 'Git', icon: '/logos/git.svg' },
      { name: 'GitHub', icon: '/logos/github.svg' },
      { name: 'VS Code', icon: '/logos/vscode.svg' },
      { name: 'VS Code Installer', icon: '/logos/vscode.svg' },
      { name: 'CLion', icon: '/logos/clion.svg' },
      { name: 'Code::Blocks', icon: '/logos/codeblocks.svg' },
      { name: 'IntelliJ IDEA', icon: '/logos/intellij.svg' },
      { name: 'npm', icon: '/logos/npm.svg' },
      { name: 'pnpm', icon: '/logos/pnpm.svg' },
      { name: 'Chrome DevTools', icon: '/logos/chrome.svg' },
      { name: 'Google Analytics', icon: '/logos/googleanalytics.svg' },
      { name: 'Search Console', icon: '/logos/googlesearchconsole.svg' },
      { name: 'Figma', icon: '/logos/figma.svg' },
      { name: 'Canva', icon: '/logos/canva.svg' },
      { name: 'Notion', icon: '/logos/notion.svg' },
      { name: 'ChatGPT', icon: '/logos/openai.svg' },
      { name: 'Claude', icon: '/logos/anthropic.svg' },
      { name: 'Perplexity', icon: '/logos/perplexity.svg' },
      { name: 'Freebuff', icon: '/logos/freebuff.png' },
      { name: 'Antigravity IDE', icon: '/logos/antigravity.png' },
      { name: 'Puku AI', icon: '/logos/puku.png' },
      { name: 'DeepSeek', icon: '/logos/deepseek.svg' },
    ],
  },
  {
    title: 'Design & More',
    items: [
      { name: 'UI / UX Design', icon: '/logos/dribbble.svg' },
      { name: 'Responsive Design', icon: '/logos/css.svg' },
      { name: 'Technical SEO', icon: '/logos/google.svg' },
      { name: 'Python Automation', icon: '/logos/python.svg' },
    ],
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
            <div>
              {g.items.map((item, i) => (
                <span
                  key={item.name}
                  style={{ transitionDelay: `${Math.min(i * 60, 600)}ms` }}
                >
                  <img src={item.icon} alt="" loading="lazy" />
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
