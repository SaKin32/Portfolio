import Reveal from './Reveal';

const GH_ICON = 'https://cdn.jsdelivr.net/npm/simple-icons@11/icons/github.svg';

const projects = [
  {
    title: 'University Room Management System',
    desc: "Our university SDP (Software Development Project) — built entirely with solid C++ to manage real room booking and allocation scheduling across campus.",
    stack: ['C++'],
    iconType: 'github',
    links: [
      { href: 'https://github.com/SaKin32/University_Room_Management_System', label: 'Code', icon: GH_ICON, invert: true },
    ],
  },
  {
    title: 'UniWeb — BUBT Student Hub',
    desc: "My personal project built for my university friends — class routine, notes, archived course materials, PDF books and exam schedule, all in one secure place. Currently live for one section, with plans to expand university-wide.",
    stack: ['HTML', 'JavaScript', 'CSS', 'Firebase'],
    iconType: 'pc',
    screenshot: 'https://s.wordpress.com/mshots/v1/' + encodeURIComponent('https://nss55s2.vercel.app/') + '?w=600',
    links: [
      { href: 'https://nss55s2.vercel.app/', label: 'Live site', icon: 'globe', invert: false },
    ],
  },
  {
    title: 'DSA Linked List Visualizer',
    desc: "A simple visualizer for linked list operations while learning DSA — still improving it further, insha'Allah.",
    stack: ['JavaScript', 'HTML/CSS'],
    iconType: 'pc',
    screenshot: 'https://s.wordpress.com/mshots/v1/' + encodeURIComponent('https://sakin32.github.io/DSA_link_list_visualizer/') + '?w=600',
    links: [
      { href: 'https://sakin32.github.io/DSA_link_list_visualizer/', label: 'Live site', icon: 'globe', invert: false },
      { href: 'https://github.com/SaKin32/DSA_link_list_visualizer', label: 'Code', icon: GH_ICON, invert: true },
    ],
  },
  {
    title: 'University Assignments',
    desc: "A collection of small university assignment projects — Job Tracker, GitHub Issue Tracker and ToolVault — built while practicing HTML, CSS and JavaScript.",
    stack: ['HTML', 'JavaScript', 'CSS'],
    iconType: 'folder',
    links: [
      { href: 'https://github.com/SaKin32/Assignment01-Jobs-Tracker', label: 'Job Tracker', icon: GH_ICON, invert: true },
      { href: 'https://github.com/SaKin32/Assignment02-Github_Issue_Tracker', label: 'Issue Tracker', icon: GH_ICON, invert: true },
      { href: 'https://github.com/SaKin32/Assignment03-toolvault', label: 'ToolVault', icon: GH_ICON, invert: true },
    ],
  },
  {
    title: 'ICT Fest Hackathon — Preliminary',
    desc: "My very first hackathon — solved the preliminary round problems under time pressure with Python.",
    stack: ['Python', 'Docker'],
    iconType: 'github',
    links: [
      { href: 'https://github.com/SaKin32/ICT_Fest_Hackathon_Preliminary', label: 'Code', icon: GH_ICON, invert: true },
    ],
  },
];

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 0 20 15.3 15.3 0 0 1 0-20z" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-11 h-11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
    </svg>
  );
}

function PcIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-11 h-11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="12" rx="1.5" />
      <line x1="8" y1="20" x2="16" y2="20" />
      <line x1="12" y1="16" x2="12" y2="20" />
    </svg>
  );
}

function CardIcon({ type }: { type: string }) {
  if (type === 'folder') return <FolderIcon />;
  if (type === 'pc') return <PcIcon />;
  return <img src={GH_ICON} alt="" className="w-11 h-11" style={{ filter: 'invert(1) brightness(1.7)' }} />;
}

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 px-[6vw] py-[90px]">
      <Reveal dir="up">
        <div className="font-mono text-xs text-[var(--red)] tracking-[0.1em] inline-flex items-center gap-2 mb-3.5">
          <span className="w-[7px] h-[7px] rounded-full bg-[var(--red)] shadow-[0_0_8px_var(--red)]" />
          PROJECTS
        </div>
      </Reveal>
      <Reveal dir="up" delay={0.05}>
        <h2 className="font-display font-extrabold text-[clamp(28px,4vw,44px)] mb-10">Things I've built</h2>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5.5">
        {projects.map((p, i) => (
          <Reveal dir="up" delay={i * 0.06} key={p.title}>
            <div className="h-full flex flex-col items-center text-center bg-[var(--panel)] border border-white/10 rounded-[10px] p-7 transition-all hover:border-[var(--red)] hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(255,26,60,.12)]">
              <div className={`w-full h-40 rounded-lg overflow-hidden mb-5 flex items-center justify-center shrink-0 ${p.screenshot ? 'border border-white/10 bg-black/40' : ''}`}>
                {p.screenshot ? (
                  <img src={p.screenshot} alt={p.title} className="w-full h-full object-cover object-top" loading="lazy" />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white">
                    <CardIcon type={p.iconType} />
                  </div>
                )}
              </div>

              <h3 className="text-[16px] font-semibold mb-2.5 leading-snug">{p.title}</h3>
              <p className="text-[var(--gray)] text-[13px] leading-[1.7] flex-1 mb-4">{p.desc}</p>

              <div className="flex gap-2 flex-wrap justify-center mb-5">
                {p.stack.map((s) => (
                  <span key={s} className="text-[10.5px] font-mono text-[var(--red)] border border-[var(--red-dim)] px-2.5 py-[3px] rounded-full">
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex gap-2.5 flex-wrap justify-center mt-auto">
                {p.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-[12.5px] font-medium px-4 py-2 rounded-lg bg-[var(--red)] text-white hover:brightness-110 transition-[filter]"
                  >
                    {l.icon === 'globe' ? (
                      <GlobeIcon />
                    ) : (
                      <img src={l.icon} alt="" className="w-4 h-4" style={l.invert ? { filter: 'invert(1) brightness(1.7)' } : {}} />
                    )}
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}