import { useEffect, useRef, useState, type ReactNode, type PointerEvent as ReactPointerEvent } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const LINKS = {
  github: 'https://github.com/ruchira-kiran',
  linkedin: 'https://www.linkedin.com/in/ruchira-kiran-514543334',
  email: 'mailto:ruchiraruchira2006@gmail.com',
};
const NAV = [
  { id: 'about', label: 'About' }, { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' }, { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' }, { id: 'contact', label: 'Contact' },
];
const PROJECTS = [
  { title: 'CollapseCast', subtitle: 'AI Company Failure Prediction', body: 'An AI early-warning system that scores company failure risk through a five-stage pipeline of Random Forest, CUSUM change-point detection and XGBoost, with an interactive dashboard for investors and HR teams.', tech: ['Python', 'FastAPI', 'React', 'Machine Learning'] },
  { title: 'Assignment Plagiarism Checker', subtitle: 'AI-Powered Web Application', body: 'A web application for assignment submission and plagiarism detection, designed to give students and faculty automated feedback on academic submissions.', tech: [] },
  { title: 'ATM Management System', subtitle: 'Console Application', body: 'A menu-driven ATM application supporting account creation, PIN login, balance enquiry, deposits, withdrawals, fund transfers and transaction tracking.', tech: ['C'] },
];
const SKILL_GROUPS = [
  { name: 'Languages', items: ['Python', 'Java', 'C'] },
  { name: 'Frameworks & Libraries', items: ['FastAPI', 'React'] },
  { name: 'Machine Learning', items: ['Random Forest', 'XGBoost', 'CUSUM Change-Point Detection'] },
  { name: 'Databases', items: ['MySQL', 'PostgreSQL', 'SQL'] },
  { name: 'Tools', items: ['Git', 'GitHub', 'VS Code'] },
  { name: 'Core Concepts', items: ['Data Structures & Algorithms', 'OOP', 'DBMS'] },
];
const EXPERIENCE = [
  { role: 'AWS Generative AI Intern', org: 'AWS, EduSkills (AICTE)', place: 'Remote', points: ['Completed a virtual internship on generative AI fundamentals and building applications with AWS services.'] },
  { role: 'AWS Data Engineering Intern', org: 'AWS, EduSkills (AICTE)', place: 'Remote', points: ['Virtual internship focused on AWS data engineering concepts and services.'] },
];
const EDUCATION = [
  { school: 'Srinivasa Ramanujan Institute of Technology', degree: 'Bachelor of Technology, Computer Science and Engineering', meta: 'Anantapur, India · CGPA 8.36/10', years: '2024 – 2028' },
  { school: 'Sri Vivekananda Junior College', degree: 'Intermediate', meta: '83.6%', years: '2022 – 2024' },
  { school: 'Narayana Concept High School', degree: 'Secondary School Certificate (SSC)', meta: '95.33%', years: '2022' },
];
const ACHIEVEMENTS = [
  'Paper Presentation: Runner-Up (1st and 2nd years)',
  'Minute Master Competition: 2nd Place',
  'Competitive programming on LeetCode, HackerRank and CodeChef',
  'Participant in AWS Hackathon, Odoo, National-Level Police and inter-college hackathons',
];
const NODES = [{ x: 8, y: 18 }, { x: 22, y: 70 }, { x: 12, y: 88 }, { x: 88, y: 14 }, { x: 94, y: 62 }, { x: 80, y: 90 }, { x: 46, y: 6 }, { x: 56, y: 94 }];
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => window.matchMedia('(pointer: fine)').matches;

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.add('is-in'); observer.disconnect(); }
    }, { threshold: 0.12 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
function Typewriter({ text, start }: { text: string; start: number }) {
  const [n, setN] = useState(() => reduceMotion() ? text.length : 0);
  useEffect(() => {
    if (reduceMotion()) return;
    let i = 0;
    let next = 0;
    const first = window.setTimeout(function step() {
      i += 1; setN(i);
      if (i < text.length) next = window.setTimeout(step, 36);
    }, start);
    return () => { clearTimeout(first); clearTimeout(next); };
  }, [text, start]);
  return <span className={n < text.length ? 'caret' : ''}>{text.slice(0, n)}</span>;
}
function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return <Reveal className="mb-12"><p className="text-sm font-bold uppercase tracking-[0.2em] text-(--color-brand)">{eyebrow}</p><h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h2></Reveal>;
}
function Lanyard() {
  return <svg className="lanyard" viewBox="0 0 120 200" aria-hidden="true" style={{ zIndex: 2 }}>
    <defs>
      <linearGradient id="strap" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="var(--color-secondary)" /><stop offset="0.5" stopColor="var(--color-primary)" /><stop offset="1" stopColor="var(--color-secondary)" /></linearGradient>
      <linearGradient id="metal" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f6f7f9" /><stop offset="0.5" stopColor="#9aa1ab" /><stop offset="1" stopColor="#e8ebef" /></linearGradient>
    </defs>
    <path d="M40 0 L58 200 L66 200 L82 0 Z" fill="url(#strap)" opacity="0.95" />
    <path d="M46 0 L60 200" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
    <rect x="46" y="-2" width="28" height="22" rx="6" fill="url(#metal)" stroke="rgba(0,0,0,0.18)" />
    <rect x="52" y="6" width="16" height="6" rx="3" fill="rgba(0,0,0,0.25)" />
    <circle cx="62" cy="200" r="4.5" fill="url(#metal)" stroke="rgba(0,0,0,0.2)" />
  </svg>;
}

export default function App() {
  const [navHidden, setNavHidden] = useState(false);
  const [active, setActive] = useState('');
  const cardRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const ids = NAV.map((item) => item.id);
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const vh = window.innerHeight;
      if (y > 140 && y > lastY + 6) setNavHidden(true);
      else if (y < lastY - 6) setNavHidden(false);
      lastY = y;
      const hero = heroRef.current;
      if (hero) {
        const rect = hero.getBoundingClientRect();
        const progress = Math.max(-1, Math.min(1, -rect.top / vh));
        document.getElementById('id-outer')?.style.setProperty('--scroll', progress.toFixed(3));
      }
      const timeline = document.getElementById('timeline');
      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (vh * 0.7 - rect.top) / rect.height));
        timeline.style.setProperty('--p', progress.toFixed(3));
      }
      let current = '';
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= vh * 0.35) current = id;
      }
      setActive(current);
    };
    const onScroll = () => { if (ticking) return; ticking = true; requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const element = cursorRef.current;
    if (!element) return;
    if (!finePointer() || reduceMotion()) { element.style.display = 'none'; return; }
    const move = (event: PointerEvent) => { element.style.transform = `translate3d(${event.clientX - 120}px, ${event.clientY - 120}px, 0)`; };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  const onHeroMove = (event: ReactPointerEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card || event.pointerType !== 'mouse' || reduceMotion()) return;
    const rect = card.getBoundingClientRect();
    const nx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
    const ny = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
    card.style.transform = `rotateX(${(-ny * 12).toFixed(2)}deg) rotateY(${(nx * 16).toFixed(2)}deg)`;
    card.style.setProperty('--mx', `${(((event.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(((event.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
  };
  const onHeroLeave = () => { if (cardRef.current) cardRef.current.style.transform = ''; };

  return <main className="min-h-screen overflow-x-hidden">
    <div ref={cursorRef} className="cursor-glow" aria-hidden="true" />
    <header className="nav fixed inset-x-0 top-0 z-40 backdrop-blur-md" style={{ transform: navHidden ? 'translateY(-110%)' : 'none', background: 'color-mix(in oklab, var(--color-bg) 82%, transparent)', borderBottom: '1px solid var(--color-border)' }}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg font-extrabold tracking-tight">Ruchira<span className="text-(--color-brand)">.</span></a>
        <ul className="hidden gap-7 text-sm font-medium md:flex">{NAV.map((item) => <li key={item.id}><a href={`#${item.id}`} className={`nav-link ${active === item.id ? 'is-active' : ''}`}>{item.label}</a></li>)}</ul>
        <a href="#contact" className="btn hidden rounded-full bg-(--color-brand) px-5 py-2.5 text-sm font-bold text-white sm:inline-block">Get in touch</a>
      </nav>
    </header>

    <section id="top" ref={heroRef} onPointerMove={onHeroMove} onPointerLeave={onHeroLeave} className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20">
      <svg className="pointer-events-none absolute inset-0 -z-0 h-full w-full" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 100">
        {['M0 30 Q 30 10 55 40 T 100 22', 'M0 78 Q 35 62 60 84 T 100 70', 'M10 0 Q 25 45 15 100'].map((path, i) => <path key={i} d={path} fill="none" stroke="var(--color-primary)" strokeOpacity="0.25" strokeWidth="0.18" vectorEffect="non-scaling-stroke" className="thread" style={{ animationDelay: `${0.4 + i * 0.3}s` }} />)}
      </svg>
      {NODES.map((node, i) => <span key={i} aria-hidden="true" className={`dot pointer-events-none absolute h-2.5 w-2.5 rounded-full ${i % 2 ? 'slow' : ''}`} style={{ left: `${node.x}%`, top: `${node.y}%`, background: i % 3 === 0 ? 'var(--color-primary)' : 'var(--color-secondary)', boxShadow: '0 0 14px var(--color-glow)', opacity: 0.7 }} />)}
      <div aria-hidden="true" className="glow-orb pointer-events-none absolute -right-24 top-1/4 h-[460px] w-[460px] rounded-full opacity-70" />
      <div aria-hidden="true" className="glow-orb pointer-events-none absolute -left-32 bottom-0 h-[360px] w-[360px] rounded-full opacity-50" />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <div className="text-center md:text-left">
          <p className="intro text-sm font-bold uppercase tracking-[0.2em] text-(--color-brand)">Computer Science Undergraduate</p>
          <h1 className="intro intro-2 mt-4 font-display text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">Zakkam Ruchira Kiran</h1>
          <p className="intro intro-3 mt-6 min-h-[1.6em] font-display text-2xl font-bold text-(--color-secondary) md:text-3xl"><Typewriter text="Turning curiosity into clean, intelligent software." start={700} /></p>
          <div className="intro intro-4 mt-8 flex flex-wrap justify-center gap-3 md:justify-start"><a href="#projects" className="btn rounded-full bg-(--color-brand) px-6 py-3 font-bold text-white">View projects</a><a href="#contact" className="btn rounded-full border border-(--color-border) bg-(--color-card) px-6 py-3 font-bold">Contact me</a></div>
          <p className="intro intro-4 mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-(--color-muted) md:justify-start"><span className="flex items-center gap-1.5"><MapPin size={15} /> Anantapur, India</span><a className="ulink flex items-center gap-1.5" href={LINKS.email}><Mail size={15} /> Email</a></p>
        </div>
        <div className="id-scene flex justify-center pt-52 md:pt-16"><div id="id-outer" className="id-outer"><div className="id-float"><Lanyard /><div ref={cardRef} className="id-card">
          <span className="id-hole" /><div className="id-band"><span>Developer ID</span><span className="id-mark">ZK</span></div>
          <div className="id-photo"><img src="/img/portrait.jpeg" alt="Portrait of Zakkam Ruchira Kiran" /></div>
          <div className="id-name">Zakkam Ruchira Kiran</div><div className="id-role">Computer Science Undergraduate</div>
          <div className="id-field">Software Development · Artificial Intelligence</div>
          <div className="id-chips"><span>Python</span><span>Java</span><span>C</span><span>FastAPI</span><span>React</span></div>
          <div className="id-foot"><span>Anantapur, India<br />SRIT · B.Tech CSE · 2028</span><div className="id-social"><a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={15} /></a><a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={15} /></a></div></div>
        </div></div></div></div>
      </div>
    </section>

    <section id="about" className="mx-auto max-w-6xl px-6 py-24"><SectionHead eyebrow="About" title="A little about me" /><Reveal><p className="max-w-3xl text-lg leading-relaxed text-(--color-muted)">I'm a Computer Science undergraduate at Srinivasa Ramanujan Institute of Technology, building a solid base in data structures, algorithms and database management. I work mainly in Python, Java and C, and I've built academic and project applications ranging from an ATM system to an AI-driven company failure predictor. I'm looking for software engineering opportunities where I can apply what I know and keep learning.</p></Reveal></section>

    <section id="experience" className="mx-auto max-w-6xl px-6 py-24"><SectionHead eyebrow="Experience" title="Virtual internships" />
      <div id="timeline" className="relative ml-2 max-w-3xl pl-8" style={{ ['--p' as string]: 0 }}><div className="absolute left-0 top-0 h-full w-px bg-(--color-border)" aria-hidden="true" /><div className="tl-line absolute left-0 top-0 h-full w-0.5 bg-(--color-brand)" aria-hidden="true" />
        <div className="space-y-12">{EXPERIENCE.map((job, i) => <Reveal key={job.role} delay={i * 120}><div className="relative"><span className="absolute -left-[37px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-(--color-brand) bg-(--color-bg)" aria-hidden="true" /><div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="font-display text-xl font-bold">{job.role}</h3><span className="text-sm text-(--color-muted)">{job.place}</span></div><p className="mt-1 font-semibold text-(--color-secondary)">{job.org}</p><ul className="mt-3 space-y-2 text-(--color-muted)">{job.points.map((point) => <li key={point} className="flex gap-2"><span className="text-(--color-brand)">■</span>{point}</li>)}</ul></div></Reveal>)}</div>
      </div>
      <Reveal className="mt-16"><h3 className="font-display text-xl font-bold">Achievements and activities</h3><ul className="mt-4 grid gap-3 md:grid-cols-2">{ACHIEVEMENTS.map((item) => <li key={item} className="rounded-2xl border border-(--color-border) bg-(--color-card) p-4 text-sm text-(--color-muted)">{item}</li>)}</ul></Reveal>
    </section>

    <section id="projects" className="mx-auto max-w-6xl px-6 py-24"><SectionHead eyebrow="Projects" title="Things I've built" /><div className="grid gap-6 md:grid-cols-3">{PROJECTS.map((project, i) => <Reveal key={project.title} delay={i * 120}><article className="proj flex h-full flex-col rounded-3xl border border-(--color-border) bg-(--color-card) p-7"><p className="text-xs font-bold uppercase tracking-[0.18em] text-(--color-brand)">{project.subtitle}</p><h3 className="mt-3 font-display text-2xl font-extrabold leading-tight">{project.title}</h3><p className="mt-4 flex-1 text-(--color-muted)">{project.body}</p>{project.tech.length > 0 && <div className="mt-6 flex flex-wrap gap-2">{project.tech.map((tech) => <span key={tech} className="chip rounded-full border border-(--color-border) px-3 py-1 text-xs font-semibold">{tech}</span>)}</div>}<a href={LINKS.github} target="_blank" rel="noreferrer" className="ulink mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-bold">GitHub <ArrowUpRight size={15} /></a></article></Reveal>)}</div></section>

    <section id="skills" className="mx-auto max-w-6xl px-6 py-24"><SectionHead eyebrow="Skills" title="What I work with" /><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{SKILL_GROUPS.map((group, i) => <Reveal key={group.name} delay={(i % 3) * 100}><div className="h-full rounded-3xl border border-(--color-border) bg-(--color-card) p-6"><h3 className="font-display text-lg font-bold">{group.name}</h3><div className="mt-4 flex flex-wrap gap-2">{group.items.map((skill) => <span key={skill} className="chip rounded-full border border-(--color-border) bg-(--color-bg) px-3 py-1.5 text-sm font-medium">{skill}</span>)}</div></div></Reveal>)}</div></section>

    <section id="education" className="mx-auto max-w-6xl px-6 py-24"><SectionHead eyebrow="Education" title="Where I learned" /><div className="grid gap-5 md:grid-cols-3">{EDUCATION.map((item, i) => <Reveal key={item.school} delay={i * 120}><div className="h-full rounded-3xl border border-(--color-border) bg-(--color-card) p-6"><p className="text-sm font-bold text-(--color-brand)">{item.years}</p><h3 className="mt-2 font-display text-lg font-bold leading-snug">{item.school}</h3><p className="mt-2 text-sm text-(--color-muted)">{item.degree}</p><p className="mt-3 text-sm font-semibold">{item.meta}</p></div></Reveal>)}</div></section>

    <section id="contact" className="mx-auto max-w-6xl px-6 pt-24 pb-12"><Reveal><div className="rounded-[32px] border border-(--color-border) bg-(--color-card) p-10 text-center md:p-16"><p className="text-sm font-bold uppercase tracking-[0.2em] text-(--color-brand)">Contact</p><h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl font-extrabold tracking-tight md:text-5xl">Let's build something useful together.</h2><div className="mt-8 flex flex-wrap justify-center gap-3"><a href={LINKS.email} className="btn flex items-center gap-2 rounded-full bg-(--color-brand) px-6 py-3 font-bold text-white"><Mail size={17} /> Email me</a><a href="tel:+918599984555" className="btn flex items-center gap-2 rounded-full border border-(--color-border) px-6 py-3 font-bold"><Phone size={17} /> +91 85999 84555</a><a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="btn flex items-center gap-2 rounded-full border border-(--color-border) px-6 py-3 font-bold"><Linkedin size={17} /> LinkedIn</a><a href={LINKS.github} target="_blank" rel="noreferrer" className="btn flex items-center gap-2 rounded-full border border-(--color-border) px-6 py-3 font-bold"><Github size={17} /> GitHub</a></div></div></Reveal><footer className="mt-10 flex flex-wrap items-center justify-between gap-4 text-sm text-(--color-muted)"><span>© {new Date().getFullYear()} Zakkam Ruchira Kiran</span><span>Anantapur, Andhra Pradesh</span></footer></section>
  </main>;
}
