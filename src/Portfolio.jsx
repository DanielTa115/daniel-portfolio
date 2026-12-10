// Daniel Ta portfolio — all content and interactions in one file.
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, Braces, Check, ChevronDown, Copy, CornerDownLeft, Layers, Mail, Menu, Wrench, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import portrait from '@/assets/daniel-portrait.jpg';
import selfie from '@/assets/daniel-selfie.jpg';

// Inline GitHub mark (newer lucide-react versions no longer ship a Github icon)
function Github({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function Linkedin() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 0H3.55C1.59 0 0 1.59 0 3.55v16.9C0 22.41 1.59 24 3.55 24h16.9c1.96 0 3.55-1.59 3.55-3.55V3.55C24 1.59 22.41 0 20.45 0zM7.12 20.45H3.56V9h3.56v11.45zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm15.11 13.02H16.9v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28z" />
    </svg>
  );
}

// ---------- Content (edit your projects, experience and skills here) ----------
// `filter` drives the filter tabs; `preview` picks the project illustration.
const projects = [
  {
    number: "01",
    title: "SSH Brute-Force Detection",
    category: "Security · SIEM",
    filter: "Security",
    preview: "terminal",
    year: "2025",
    githubUrl: "https://github.com/DanielTa115/splunk-ssh-brute-force-detection",
    description:
      "Used Splunk to analyze Linux authentication logs and flag repeated failed SSH logins. Created searches, alerts, and dashboard views to investigate suspicious activity.",
    details: [
      "Collected and analyzed Linux authentication logs",
      "Wrote Splunk SPL searches for brute-force patterns",
      "Built alerting and dashboard views for investigation",
    ],
    stack: ["Splunk", "SPL", "Linux", "Log analysis"],
  },
  {
    number: "02",
    title: "Cross-Platform Microlearning",
    category: "Mobile · Full stack",
    filter: "Mobile",
    preview: "phone-learn",
    year: "2025",
    githubUrl: "https://github.com/Culty48/code_microlearning_app",
    description:
      "A Flutter app concept for learning to code through short lessons. Uses a shared Dart codebase for the mobile interface.",
    details: [
      "Built reusable screens for lesson-based learning",
      "Used Flutter and Dart for cross-platform UI",
      "Explored game-style progression between lessons",
    ],
    stack: ["Flutter", "Dart", "Firebase", "UI design"],
  },
  {
    number: "03",
    title: "Mortgage Application Tracker",
    category: "Web app · Data",
    filter: "Web",
    preview: "dashboard",
    year: "Concept",
    githubUrl: "https://github.com/DanielTa115/4413FinalProject",
    description:
      "A dashboard concept for tracking mortgage applications, missing documents, and processing timelines.",
    details: [
      "Organized applications by processing stage",
      "Planned validation checks for missing information",
      "Planned how to display application status and document requirements",
    ],
    stack: ["Dashboard UI", "Validation", "Workflow design"],
  },
  {
    number: "04",
    title: "Course Tracker & Store App",
    category: "Mobile · Android",
    filter: "Mobile",
    preview: "phone-courses",
    year: "2024",
    githubUrl: "https://github.com/DanielTa115/EECS4443Lab3CourseTrackerStore",
    description:
      "An Android app built with Java that combines course tracking and an in-app store. Includes a shared navigation screen and a log of purchases.",
    details: [
      "Built a central navigation screen for the course tracker and store",
      "Recorded purchases in a transaction log",
      "Tracked course state and progress",
    ],
    stack: ["Android", "Java", "Mobile UI", "Transactions"],
  },
  {
    number: "05",
    title: "Floopy Bord",
    category: "Game · Unity",
    filter: "Games",
    preview: "bird-game",
    year: "2024",
    githubUrl: "https://github.com/DanielTa115/Floopy-Bord",
    description:
      "A Flappy Bird-style game I built to practice Unity and C#. Press the spacebar to keep the bird in the air and pass through the gaps between pipes.",
    details: [
      "Used Rigidbody2D for the bird’s movement and collision detection",
      "Spawned moving pipes at random heights and removed them off screen",
      "Added scoring, a game-over screen, and scene restart logic",
    ],
    stack: ["Unity", "C#", "2D physics"],
  },
];

const experience = [
  {
    period: "Jan 2025 – Aug 2025",
    role: "QA Analyst · Automation Intern",
    company: "theScore",
    note:
      "Tested iOS, Android, and web releases, investigated production issues, and worked with developers to resolve bugs.",
    wins: [
      "Identified 20+ P1 defects during testing",
      "Helped reduce manual validation time by 20%",
      "Ran regression tests, tested deep links, and debugged network requests",
    ],
    tags: ["QA", "Charles Proxy", "Jira", "CI/CD"],
  },
  {
    period: "Valid Mar 2026 – Mar 2029",
    role: "Certified in Cybersecurity",
    company: "ISC2",
    note: "Security principles, business continuity, access controls, and network security.",
  },
  {
    period: "Sep 2020 – present",
    role: "BSc, Computer Science",
    company: "York University",
    note:
      "Studying software development, algorithms, and computer systems, with projects in mobile development, data, and security.",
  },
];

const skillGroups = [
  { label: "Languages", icon: Braces, items: ["Java", "Python", "JavaScript", "Dart", "Bash"] },
  { label: "Build", icon: Layers, items: ["React", "Flutter", "Node.js", "Firebase", "SQL"] },
  { label: "Tools", icon: Wrench, items: ["Git", "Splunk", "Jira", "Charles Proxy", "Linux"] },
];

// Shown when a tool chip is clicked. Edit freely.
const toolNotes = {
  Java: "Course Tracker & Store App (Android), plus coursework at York",
  Python: "Scripting, data work, and coursework projects",
  JavaScript: "Web projects, this portfolio, and Node.js tooling",
  Dart: "Cross-Platform Microlearning app (Flutter)",
  Bash: "Log parsing and automation around Linux auth logs",
  React: "This portfolio and web dashboard concepts",
  Flutter: "Cross-Platform Microlearning app",
  'Node.js': "Tooling and small web back ends",
  Firebase: "Cross-Platform Microlearning app",
  SQL: "Coursework and the Mortgage Application Tracker data model",
  Git: "Version control for projects and coursework",
  Splunk: "SSH Brute-Force Detection pipeline",
  Jira: "Bug tracking and triage during my theScore internship",
  'Charles Proxy': "Network debugging at theScore",
  Linux: "SSH Brute-Force Detection (auth logs) and daily tooling",
};

// ---------- Page ----------
const email = 'takdaniel487@gmail.com';
const filters = ['All work', 'Security', 'Mobile', 'Web', 'Games'];
const navLinks = [['projects', 'Work'], ['experience', 'Experience'], ['toolkit', 'Toolkit'], ['playground', 'Terminal']];
const interactive = ['phone-learn', 'phone-courses', 'dashboard'];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Prompt({ children }) { return <div className="prompt-label" aria-hidden="true"><span>$</span>{children}</div>; }
function WindowBar({ title }) { return <div className="window-bar" aria-hidden="true"><i className="window-dot"/><i className="window-dot"/><i className="window-dot"/><span>{title}</span></div>; }

// Highlights the nav link for the section currently in view
function useScrollSpy(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const onScroll = () => {
      let current = '';
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return active;
}

// True once the element has scrolled into view (used to start the terminal typing)
function useSeen(ref) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return seen;
}

const sshLines = [
  { t: '$ monitor /var/log/auth.log', cmd: true },
  { t: 'parsing authentication events' },
  { t: 'counting failed SSH logins by source' },
  { t: 'ALERT  brute-force pattern detected', warn: true },
  { t: 'investigation dashboard ready' },
];

// Types the log once when it scrolls into view, then stays
function TerminalPreview() {
  const ref = useRef(null);
  const seen = useSeen(ref);
  const [count, setCount] = useState(prefersReducedMotion() ? sshLines.length : 0);
  useEffect(() => {
    if (!seen) return;
    if (prefersReducedMotion()) { setCount(sshLines.length); return; }
    const id = setInterval(() => setCount((c) => { if (c >= sshLines.length) { clearInterval(id); return c; } return c + 1; }), 600);
    return () => clearInterval(id);
  }, [seen]);
  return (
    <div className="preview-terminal" ref={ref}>
      <WindowBar title="splunk · ssh-detection" />
      <div className="terminal-code" role="img" aria-label="Simulated log output: a brute-force pattern is detected in the SSH auth log">
        {sshLines.slice(0, count).map((l) => <div key={l.t} className={l.warn ? 'warn' : l.cmd ? 'cmd' : ''}>{l.t}</div>)}
        <span className="terminal-cursor" />
      </div>
    </div>
  );
}

function PhonePreview({ variant }) {
  const learn = variant === 'learn';
  const [done, setDone] = useState(false);
  return (
    <button type="button" className={`phone-mock ${done ? 'done' : ''}`} onClick={() => setDone(!done)} aria-pressed={done}
      aria-label={learn ? 'Complete the sample lesson' : 'Save sample course progress'}>
      <div className="phone-notch" />
      <span className="phone-label">{learn ? 'Daily lesson' : 'My courses'}</span>
      <strong className="phone-title">{learn ? 'Learn to code,\none lesson at a time' : 'Course progress'}</strong>
      <div className="phone-lesson">
        {learn ? '01 · Variables' : 'EECS 4443'}
        <strong>{done ? (learn ? 'Lesson complete' : 'Progress saved') : (learn ? 'Hello, world' : 'In progress')}</strong>
        <div className="phone-progress-track"><div className="phone-progress" style={{ transform: `scaleX(${done ? 1 : 0.75})` }} /></div>
      </div>
      <div className="phone-next">{learn ? 'Next lesson' : 'Store'}<ArrowRight size={12} aria-hidden="true"/></div>
    </button>
  );
}

function DashboardPreview() {
  const initial = { total: 12, progress: 8, done: 4 };
  const [s, setS] = useState(initial);
  const advance = () => setS((v) => (v.progress > 0 ? { ...v, progress: v.progress - 1, done: v.done + 1 } : initial));
  return (
    <div className="dashboard-mock">
      <div className="dashboard-top"><strong>Applications</strong><button type="button" className="dashboard-add" onClick={advance}>{s.progress > 0 ? 'Advance one' : 'Reset'}</button></div>
      <div className="dashboard-stats"><div><strong>{s.total}</strong>Total</div><div><strong>{s.progress}</strong>In progress</div><div><strong>{s.done}</strong>Completed</div></div>
      {[['APP-1042', 'In review'], ['APP-1043', 'Documents pending'], ['APP-1044', 'Approved']].map(([id, status]) => <div className="dashboard-line" key={id}><span>{id}</span><span>{status}</span></div>)}
    </div>
  );
}

function BirdPreview() {
  return (
    <svg className="bird-game-preview" viewBox="0 0 360 170" role="img" aria-label="Illustration of a bird flying between green pipes">
      <rect width="360" height="170" fill="#e4ede8"/>
      <path d="M30 42h45m150-16h58" stroke="#fff" strokeWidth="12" strokeLinecap="round"/>
      <g fill="#46775c" stroke="#244b38" strokeWidth="3">
        <path d="M218 0h35v43h-35zM212 43h47v13h-47zM218 124h35v46h-35zM212 111h47v13h-47z"/>
      </g>
      <g stroke="#244b38" strokeWidth="3">
        <ellipse cx="130" cy="83" rx="20" ry="16" fill="#e8ce68"/>
        <ellipse cx="116" cy="88" rx="10" ry="7" fill="#e6ae52"/>
        <path d="M149 82h13l-13 8z" fill="#e78f66"/>
        <circle cx="138" cy="77" r="3" fill="#244b38" stroke="none"/>
      </g>
      <path d="M0 156h360" stroke="#9bbd8c" strokeWidth="28"/>
    </svg>
  );
}

function ProjectPreview({ project }) {
  const kind = project.preview;
  return (
    <div className="project-preview">
      {kind === 'terminal' && <TerminalPreview />}
      {kind === 'phone-learn' && <PhonePreview variant="learn" />}
      {kind === 'phone-courses' && <PhonePreview variant="courses" />}
      {kind === 'dashboard' && <DashboardPreview />}
      {kind === 'bird-game' && <BirdPreview />}
      <span className="preview-caption">Illustrative preview{interactive.includes(kind) ? ' · click to try' : ''}</span>
    </div>
  );
}

// Each entry is one command and its output; `img` adds the selfie under it
const introHistory = [{ text: 'daniel@portfolio:~$ hello\nHey, I’m Daniel. Thanks for stopping by.\nType help to see the commands.' }];
const selfieCommands = ['selfie', 'whoami --real'];

export default function Portfolio() {
  const [filter, setFilter] = useState('All work');
  const [expanded, setExpanded] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [tool, setTool] = useState(null);
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState(introHistory);
  const [past, setPast] = useState([]);
  const [pastIndex, setPastIndex] = useState(-1);
  const historyRef = useRef(null);
  const active = useScrollSpy(['projects', 'experience', 'toolkit', 'playground', 'contact']);

  const scrollToEnd = () => { if (historyRef.current) historyRef.current.scrollTop = historyRef.current.scrollHeight; };
  useEffect(scrollToEnd, [history]);

  const execute = (input) => {
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;
    const replies = {
      help: 'Available commands: about, skills, projects, contact, selfie, clear',
      selfie: '1 image found. You asked for this',
      'whoami --real': '1 image found. You asked for this',
      about: 'Daniel Ta · Toronto, ON\nComputer Science @ York University\nSoftware development / QA / Cybersecurity',
      skills: skillGroups.map((g) => `${g.label.toLowerCase()}: ${g.items.join(', ')}`).join('\n'),
      projects: projects.map((p) => `${p.number}. ${p.title}`).join('\n'),
      contact: `Get in touch:\n${email}\ngithub.com/DanielTa115`,
    };
    setPast((p) => [input, ...p]);
    setPastIndex(-1);
    const entry = { text: `daniel@portfolio:~$ ${input}\n${replies[cmd] ?? `Command not found: ${input}. Try help.`}`, img: selfieCommands.includes(cmd) };
    setHistory(cmd === 'clear' ? [] : (h) => [...h, entry]);
    setCommand('');
  };

  // Up / down arrows walk through earlier commands
  const onKeyDown = (e) => {
    if (e.key === 'ArrowUp' && past.length) {
      e.preventDefault();
      const next = Math.min(pastIndex + 1, past.length - 1);
      setPastIndex(next); setCommand(past[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = pastIndex - 1;
      setPastIndex(next); setCommand(next >= 0 ? past[next] : '');
    }
  };

  const copyEmail = async () => { try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); } };

  const visibleProjects = projects.filter((p) => filter === 'All work' || p.filter === filter);
  const [work, cert, school] = experience;

  return <>
    <header className="site-header"><div className="portfolio-shell header-inner">
      <a href="#home" className="wordmark">Daniel Ta</a>
      <nav className={`navigation ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">{navLinks.map(([id, label]) => <a href={`#${id}`} key={id} data-active={active === id} aria-current={active === id ? 'true' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <Button variant="portfolio" asChild className="header-contact"><a href={`mailto:${email}`}>Contact me</a></Button>
      <Button variant="quiet" size="icon" className="mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</Button>
    </div></header>
    <main>
      <div className="portfolio-shell">
        <section id="home" className="hero">
          <div className="hero-copy">
            <Prompt>whoami</Prompt>
            <h1>Daniel Ta</h1>
            <p className="hero-lede">Software development, testing and security</p>
            <p className="hero-description">I’m a computer science student at York University. I’ve worked in QA at theScore and built projects in mobile development and security.</p>
            <div className="hero-actions">
              <Button variant="portfolio" asChild><a href="#projects">See my projects <ArrowDown/></a></Button>
              <Button variant="quiet" asChild><a href="https://github.com/DanielTa115" target="_blank" rel="noreferrer"><Github/> GitHub</a></Button>
            </div>
          </div>
          <figure className="hero-photo"><img src={portrait} width={640} height={800} alt="Daniel Ta smiling, wearing glasses and a grey jacket" fetchPriority="high"/></figure>
        </section>
        <div className="quick-facts">
          <div className="fact"><div className="fact-label">Currently</div><div className="fact-value">Computer Science at York</div></div>
          <div className="fact"><div className="fact-label">Previously</div><div className="fact-value">QA Automation at theScore</div></div>
          <div className="fact"><div className="fact-label">Certified</div><div className="fact-value">ISC2 Certified in Cybersecurity</div></div>
          <div className="fact"><div className="fact-label">Based in</div><div className="fact-value">Toronto, Canada</div></div>
        </div>

        <section className="section" id="projects">
          <div className="section-heading">
            <div><Prompt>ls ~/projects</Prompt><h2>Projects</h2><p className="section-subtitle">Personal and university projects in security, mobile, web and games</p></div>
            <div className="filters" role="group" aria-label="Filter projects">{filters.map((f) => <Button variant="filter" key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</Button>)}</div>
          </div>
          <div className="project-grid">{visibleProjects.map((p) => {
            const open = expanded.includes(p.number);
            return <article className="project-card" key={p.number}>
              <ProjectPreview project={p}/>
              <div className="project-body">
                <div className="project-meta"><span>{p.category}</span><span>{p.year}</span></div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">{p.stack.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                <div className="project-footer">
                  <button type="button" className="text-link" aria-expanded={open} aria-controls={`notes-${p.number}`} onClick={() => setExpanded(open ? expanded.filter((x) => x !== p.number) : [...expanded, p.number])}>
                    {open ? 'Hide details' : 'Project details'} <ChevronDown size={16} style={{ transform: open ? 'rotate(180deg)' : undefined }}/>
                  </button>
                  {p.githubUrl && <a className="text-link" href={p.githubUrl} target="_blank" rel="noreferrer" aria-label={`Source code for ${p.title} on GitHub`}><Github size={16}/> Source code</a>}
                </div>
                {open && <ul id={`notes-${p.number}`} className="build-notes">{p.details.map((d) => <li key={d}><Check size={16}/>{d}</li>)}</ul>}
              </div>
            </article>;
          })}</div>
        </section>
      </div>

      <div className="experience-band">
        <section id="experience" className="portfolio-shell section experience-layout">
          <div>
            <Prompt>cat background.md</Prompt>
            <h2>Experience and education</h2>
            <p className="experience-intro">QA work at theScore, computer science at York, and a certification in cybersecurity.</p>
          </div>
          <div>
            <div className="group-label">Work</div>
            <article className="experience-item">
              <div className="experience-top"><div><div className="company">{work.company}</div><h3>{work.role}</h3></div><span className="period">{work.period}</span></div>
              <p>{work.note}</p>
              <ul>{work.wins.map((w) => <li key={w}><Check size={16}/>{w}</li>)}</ul>
              <div className="tags">{work.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
            </article>
            <div className="credentials-grid">
              <div>
                <div className="group-label">Education</div>
                <article className="experience-item">
                  <div className="company">{school.company}</div>
                  <h3>{school.role}</h3>
                  <div className="period">{school.period}</div>
                  <p>{school.note}</p>
                </article>
              </div>
              <div>
                <div className="group-label">Certification</div>
                <article className="experience-item">
                  <div className="company">{cert.company}</div>
                  <h3>{cert.role}<span className="keycap">CC</span></h3>
                  <div className="period">{cert.period}</div>
                  <p>{cert.note}</p>
                </article>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section id="toolkit" className="portfolio-shell section">
        <div className="section-heading"><div><Prompt>ls ~/tools</Prompt><h2>Tools I’ve used</h2><p className="section-subtitle">Languages, frameworks and tools from my projects, coursework and QA work. Select one to see where I’ve used it.</p></div></div>
        <div className="toolkit-layout">{skillGroups.map(({ label, icon: Icon, items }) => (
          <div className="toolkit-group" key={label}>
            <h3><Icon size={16} strokeWidth={1.5} aria-hidden="true"/>{label}</h3>
            <div className="tags">{items.map((t) => <button type="button" className="tool-chip" key={t} aria-pressed={tool === t} onClick={() => setTool(tool === t ? null : t)}>{t}</button>)}</div>
          </div>
        ))}</div>
        <div className="tool-panel" role="status" aria-live="polite">
          {tool
            ? <><span className="cmd">$ whereis {tool.toLowerCase()}</span><span>{toolNotes[tool]}</span></>
            : <span className="dim">$ select a tool above<span className="terminal-cursor"/></span>}
        </div>
      </section>

      <div className="experience-band">
        <section id="playground" className="portfolio-shell section playground-layout">
          <div>
            <Prompt>bash</Prompt>
            <h2>Try a few commands</h2>
            <p className="experience-intro">Type help or pick a command. The up arrow recalls earlier ones.</p>
            <div className="command-options">{['about', 'skills', 'projects', 'contact', 'clear'].map((c) => <button type="button" className="command-chip" key={c} onClick={() => execute(c)}>{c}</button>)}</div>
          </div>
          <div className="command-terminal">
            <WindowBar title="daniel@portfolio — bash"/>
            <div className="command-body">
              <div className="command-history" role="log" aria-live="polite" ref={historyRef}>
                {history.map((e, i) => <div className="history-entry" key={i}>{e.text}{e.img && <img src={selfie} width={480} height={480} alt="Very close selfie of Daniel looking sideways, a green terminal reflected in his glasses" onLoad={scrollToEnd}/>}</div>)}
              </div>
              <form className="command-form" onSubmit={(e) => { e.preventDefault(); execute(command); }}>
                <span aria-hidden="true">$</span>
                <input value={command} onChange={(e) => setCommand(e.target.value)} onKeyDown={onKeyDown} aria-label="Terminal command" placeholder="help" autoComplete="off" spellCheck={false}/>
                <button type="submit" aria-label="Run command" title="Run command"><CornerDownLeft size={16}/></button>
              </form>
            </div>
          </div>
        </section>
      </div>

      <div className="portfolio-shell">
        <section id="contact" className="contact-section">
          <Prompt>mail daniel</Prompt>
          <h2>Get in touch</h2>
          <p>I’m looking for opportunities in software development, QA and cybersecurity. Email me or connect on LinkedIn.</p>
          <div className="contact-actions">
            <Button variant="portfolio" asChild><a href={`mailto:${email}`}><Mail/>{email}</a></Button>
            <Button variant="quiet" className="icon-button" aria-label={copied ? 'Email copied' : 'Copy email address'} title={copied ? 'Copied' : 'Copy email address'} onClick={copyEmail}>{copied ? <Check/> : <Copy/>}</Button>
            <Button variant="quiet" asChild className="icon-button"><a href="https://www.linkedin.com/in/daniel-ta-546737177" target="_blank" rel="noopener noreferrer" aria-label="Daniel Ta on LinkedIn" title="LinkedIn"><Linkedin/></a></Button>
            <Button variant="quiet" asChild className="icon-button"><a href="https://github.com/DanielTa115" target="_blank" rel="noopener noreferrer" aria-label="Daniel Ta on GitHub" title="GitHub"><Github/></a></Button>
          </div>
        </section>
        <footer className="site-footer"><span>© 2026 Daniel Ta</span><a href="#home">Back to top <ArrowUp size={16}/></a></footer>
      </div>
    </main>
  </>;
}
