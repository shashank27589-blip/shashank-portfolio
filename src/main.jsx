import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Bot, BriefcaseBusiness, Check, Command, Copy, Database, ExternalLink, Github, Layers3, Linkedin, Mail, Menu, MessageSquare, MousePointer2, Phone, Terminal, X, Zap } from 'lucide-react'
import './styles.css'
import './contact.css'

const EMAIL = 'shashank27589@gmail.com'
const links = { github: 'https://github.com/shashank27589-blip', linkedin: 'https://www.linkedin.com/in/shashank-kashyap-7b884228a/', leetcode: 'https://leetcode.com/u/shashankics64/' }
const projects = [
  { n: '01', title: 'Agentic RAG-based\nIT Support Copilot', type: 'AI SYSTEMS', description: 'An autonomous support copilot that reasons across tools and vector search to resolve IT queries with speed and accuracy.', stack: ['Python', 'FastAPI', 'LangGraph', 'LangChain', 'Pinecone', 'Docker'], icon: Bot, large: true, accent: 'violet' },
  { n: '02', title: 'Real-time Chat', type: 'FULL-STACK', description: 'A live messaging platform with secure authentication, REST APIs, and persistent conversation history.', stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'], icon: MessageSquare, accent: 'cyan' },
  { n: '03', title: 'Pet Store', type: 'E-COMMERCE', description: 'A full-stack storefront with a polished shopping experience and seamless cloud deployment.', stack: ['React', 'Node.js', 'MongoDB', 'Vercel'], icon: Layers3, accent: 'blue', live: 'https://pet-store-six-nu.vercel.app/', repo: 'https://github.com/shashank27589-blip/Pet-Store' },
]
const skillGroups = [
  { label: 'CORE SDE & FULL-STACK', icon: Terminal, featured: true, skills: ['React.js', 'TypeScript', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Tailwind CSS'] },
  { label: 'AI & BACKEND SYSTEMS', icon: Bot, skills: ['Python', 'FastAPI', 'LangGraph', 'LangChain', 'Pinecone', 'Agentic RAG', 'Docker'] },
  { label: 'DATA & DATABASES', icon: Database, skills: ['MySQL', 'CTEs', 'Window Functions', 'Joins', 'Subqueries', 'Data Visualization'] },
  { label: 'TOOLS & DEPLOYMENT', icon: Zap, skills: ['Git', 'GitHub', 'Vercel', 'Render'] },
]
const navItems = [['Work', '#work'], ['Experience', '#experience'], ['Skills', '#skills'], ['About', '#about'], ['Contact', '#contact']]

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: .65, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
}

function App() {
  const [palette, setPalette] = useState(false)
  const [menu, setMenu] = useState(false)
  const [copied, setCopied] = useState(false)
  const [query, setQuery] = useState('')
  const [spot, setSpot] = useState({ x: 50, y: 10 })
  useEffect(() => {
    const move = e => setSpot({ x: (e.clientX / innerWidth) * 100, y: (e.clientY / innerHeight) * 100 })
    const key = e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(v => !v) } if (e.key === 'Escape') { setPalette(false); setMenu(false) } }
    window.addEventListener('pointermove', move); window.addEventListener('keydown', key)
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('keydown', key) }
  }, [])
  const copyEmail = async () => { try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { window.location.href = `mailto:${EMAIL}` } }
  const commands = [
    ...navItems.map(([label, href]) => ({ label: `Go to ${label}`, sub: href, action: () => { document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }); setPalette(false) } })),
    { label: 'Copy email address', sub: EMAIL, action: () => { copyEmail(); setPalette(false) } },
    { label: 'Open SDE resume', sub: 'Primary resume · PDF', action: () => { window.open('/sde-resume.pdf', '_blank', 'noopener'); setPalette(false) } },
    { label: 'Open Data Analyst resume', sub: 'PDF', action: () => { window.open('/analyst-resume.pdf', '_blank', 'noopener'); setPalette(false) } },
  ].filter(x => `${x.label} ${x.sub}`.toLowerCase().includes(query.toLowerCase()))
  const cardTilt = e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--rx', `${-((e.clientY-r.top)/r.height-.5)*4}deg`); e.currentTarget.style.setProperty('--ry', `${((e.clientX-r.left)/r.width-.5)*5}deg`) }
  const resetTilt = e => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }

  return <div className="site-shell" style={{ '--spot-x': `${spot.x}%`, '--spot-y': `${spot.y}%` }}>
    <div className="ambient" aria-hidden="true" />
    <header className="nav-wrap"><nav className="nav glass" aria-label="Main navigation">
      <a href="#top" className="brand" aria-label="Shashank Kashyap home"><span className="brand-mark">S<span>.</span></span><span className="brand-name">SHASHANK<br/><small>KASHYAP</small></span></a>
      <div className="nav-links">{navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
      <div className="nav-actions"><button className="command-trigger" onClick={() => setPalette(true)} aria-label="Open command palette"><Command size={14}/><span>Quick jump</span><kbd>⌘ K</kbd></button><a className="nav-resume" href="/sde-resume.pdf" target="_blank" rel="noreferrer">SDE Resume <ArrowUpRight size={14}/></a></div>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
    </nav>{menu && <div className="mobile-panel glass">{navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}<ArrowUpRight size={14}/></a>)}<a href="/sde-resume.pdf" target="_blank" rel="noreferrer">Download SDE Resume<ArrowUpRight size={14}/></a></div>}</header>

    <main id="top">
      <section className="hero section-container">
        <Reveal className="hero-copy">
          <div className="availability"><span className="pulse-dot"/> AVAILABLE FOR SDE & AI ENGINEERING ROLES</div>
          <p className="eyebrow hero-kicker">FULL-STACK DEVELOPER <i/> AI ENGINEER</p>
          <h1>Building things<br/>that <span className="gradient-text">think<span className="period">.</span></span></h1>
          <p className="hero-description">I’m <strong>Shashank Kashyap</strong> — a developer who turns complex problems into scalable products. From production grade MERN apps to agentic AI systems, I build for what’s next.</p>
          <div className="hero-ctas"><a className="btn btn-primary" href="/sde-resume.pdf" target="_blank" rel="noreferrer"><span className="btn-glint"/>Download SDE Resume<ArrowUpRight size={16}/></a><a className="btn btn-secondary" href="/analyst-resume.pdf" target="_blank" rel="noreferrer">Data Analyst Resume<ArrowUpRight size={15}/></a><a className="text-link" href="#work">View projects <ArrowDownRight size={15}/></a></div>
          <div className="hero-foot"><span><MousePointer2 size={13}/> SCROLL TO EXPLORE</span><span className="hero-foot-line"/><span className="mono">IIIT AGARTALA · CSE ’27</span></div>
        </Reveal>
        <Reveal className="hero-art" delay={.15}><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-core"><div className="core-top"><span className="core-window"><i/><i/><i/></span><span className="mono">/ thinking.outside_box</span></div><div className="core-code"><span className="code-muted">01</span> <span className="code-purple">const</span> <span className="code-cyan">future</span> = {'{'}</div><div className="core-code indent"><span className="code-muted">02</span> <span className="code-orange">build</span>: <span className="code-green">"useful"</span>,</div><div className="core-code indent"><span className="code-muted">03</span> <span className="code-orange">think</span>: <span className="code-green">"systems"</span>,</div><div className="core-code indent"><span className="code-muted">04</span> <span className="code-orange">ship</span>: <span className="code-green">true</span></div><div className="core-code"><span className="code-muted">05</span> {'}'}</div><div className="core-output"><span className="output-dot"/> ALL SYSTEMS NOMINAL</div><span className="float-chip chip-ai"><Bot size={14}/> AGENTIC AI</span><span className="float-chip chip-stack"><Layers3 size={14}/> FULL-STACK</span></div><div className="hero-visual-note mono">FIG 01 — A BUILDER'S MINDSET</div></Reveal>
      </section>

      <div className="metrics section-container"><div className="metric"><strong>650<span>+</span></strong><span>PROBLEMS SOLVED</span></div><div className="metric"><strong>1700<span>+</span></strong><span>MAX LEETCODE RATING</span></div><div className="metric metric-wide"><strong>EX-SDE INTERN</strong><span>@ HPCL-MITTAL ENERGY LIMITED</span></div><div className="metric metric-wide"><strong>MERN <i>+</i> AGENTIC AI</strong><span>FULL-STACK TO INTELLIGENT SYSTEMS</span></div></div>

      <section id="work" className="section-container content-section"><Reveal className="section-heading"><div><p className="eyebrow"><span>01</span> SELECTED WORK</p><h2>Ideas into <span className="gradient-text">impact.</span></h2></div><p className="section-aside">A few things I’ve designed, engineered,<br/>and brought to life.</p></Reveal><div className="project-grid">{projects.map((p, i) => <Reveal className={`project-wrap ${p.large ? 'project-large' : ''}`} key={p.n} delay={i*.08}><article className={`project-card glass accent-${p.accent}`} onMouseMove={cardTilt} onMouseLeave={resetTilt}><div className="project-visual"><div className="visual-grid"/><div className="visual-orb"><p.icon size={p.large ? 48 : 38} strokeWidth={1.1}/></div><span className="project-index mono">PROJECT / {p.n}</span><span className="visual-label mono">{p.type}</span>{p.large && <div className="visual-diagram"><span>QUERY</span><ArrowRight size={13}/><span>RETRIEVE</span><ArrowRight size={13}/><span>REASON</span><ArrowRight size={13}/><span className="diagram-answer">RESOLVE</span></div>}</div><div className="project-info"><div className="project-title-row"><div><p className="eyebrow project-type">{p.type}</p><h3>{p.title.split('\n').map((line, idx) => <React.Fragment key={line}>{idx > 0 && <br/>}{line}</React.Fragment>)}</h3></div><span className="project-arrow"><ArrowUpRight size={17}/></span></div><p className="project-description">{p.description}</p><div className="tag-list">{p.stack.map(t => <span className="tech-tag" key={t}>{t}</span>)}</div>{(p.live || p.repo) && <div className="project-links">{p.live && <a href={p.live} target="_blank" rel="noreferrer">Live site <ExternalLink size={13}/></a>}{p.repo && <a href={p.repo} target="_blank" rel="noreferrer"><Github size={13}/> Source</a>}</div>}</div></article></Reveal>)}</div></section>

      <section id="experience" className="section-container content-section"><Reveal className="section-heading"><div><p className="eyebrow"><span>02</span> EXPERIENCE</p><h2>Built in the <span className="gradient-text">real world.</span></h2></div><span className="mono section-count">01 ROLE</span></Reveal><Reveal><article className="experience-card glass"><div className="exp-rail"><span className="exp-node"><BriefcaseBusiness size={17}/></span><span className="exp-line"/></div><div className="exp-main"><div className="exp-top"><div><p className="eyebrow">SOFTWARE DEVELOPMENT · INTERNSHIP</p><h3>Software Developer Intern</h3><p className="company">HPCL-Mittal Energy Limited <span>·</span> Bathinda, India</p></div><span className="date-pill mono">MAY — JUN 2026</span></div><p className="exp-description">Built a Facility Booking Assistant that made it easier for employees to find, book, and manage workplace resources.</p><div className="exp-highlights"><div><span className="highlight-mark">↗</span><p>Developed with <b>React.js, TypeScript, SPFx</b> and SharePoint Lists.</p></div><div><span className="highlight-mark">↗</span><p>Engineered dual <b>chatbot + manual booking</b> workflows and a centralized management dashboard.</p></div></div><div className="tag-list">{['React.js', 'TypeScript', 'SharePoint', 'SPFx'].map(x=><span className="tech-tag" key={x}>{x}</span>)}</div></div><span className="exp-watermark mono">HMEL / 2026</span></article></Reveal></section>

      <section id="skills" className="section-container content-section"><Reveal className="section-heading"><div><p className="eyebrow"><span>03</span> THE TOOLKIT</p><h2>My kind of <span className="gradient-text">stack.</span></h2></div><p className="section-aside">The right tools for the right<br/>kind of problem.</p></Reveal><div className="skill-grid">{skillGroups.map((g,i)=><Reveal key={g.label} delay={i*.06}><article className={`skill-card glass ${g.featured ? 'skill-featured' : ''}`}><div className="skill-head"><span className="skill-icon"><g.icon size={16}/></span><span className="eyebrow">{g.label}</span>{g.featured && <span className="core-badge">CORE</span>}</div><div className="skill-list">{g.skills.map((s,j)=><span className="skill-item" key={s} style={{'--i':j}}>{s}</span>)}</div></article></Reveal>)}</div></section>

      <section id="about" className="section-container content-section"><Reveal className="section-heading"><div><p className="eyebrow"><span>04</span> OFF THE KEYBOARD</p><h2>Always in <span className="gradient-text">the arena.</span></h2></div></Reveal><Reveal><a className="achievement-card glass" href={links.leetcode} target="_blank" rel="noreferrer"><div className="achievement-icon"><Zap size={22}/></div><div className="achievement-copy"><p className="eyebrow">COMPETITIVE PROGRAMMING</p><h3>Consistency compounds.</h3><p>650+ DSA problems solved. Every problem is another rep in the craft.</p></div><div className="achievement-stat"><strong>1700+</strong><span>MAX CONTEST RATING</span></div><span className="achievement-link"><ArrowUpRight size={20}/></span></a></Reveal></section>

      <section id="contact" className="contact-section"><div className="section-container"><Reveal className="contact-card glass"><div className="contact-glow"/><div className="contact-top"><p className="eyebrow"><span>05</span> HAVE A GOOD ONE IN MIND?</p><span className="availability"><span className="pulse-dot"/> OPEN TO OPPORTUNITIES</span></div><h2>Let’s build<br/>something <span className="gradient-text">meaningful.</span></h2><div className="contact-bottom"><div><p>Have a role, idea, or interesting problem? My inbox is open.</p><a className="email-link" href={`mailto:${EMAIL}`}>{EMAIL}<ArrowUpRight size={15}/></a><a className="phone-link" href="tel:+918581044316"><Phone size={13}/> +91 8581044316</a></div><button className="btn btn-primary copy-button" onClick={copyEmail}>{copied ? <Check size={16}/> : <Copy size={15}/>} {copied ? 'Email copied' : 'Copy email'}</button></div></Reveal><footer className="footer"><a href="#top" className="brand"><span className="brand-mark">S<span>.</span></span><span className="brand-name">SHASHANK<br/><small>KASHYAP</small></span></a><span className="footer-note mono">DESIGNED & BUILT WITH INTENTION · 2026</span><div className="socials"><a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16}/></a><a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16}/></a><a href={links.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Zap size={16}/></a><a href={`mailto:${EMAIL}`} aria-label="Email"><Mail size={16}/></a></div></footer></div></section>
    </main>

    <AnimatePresence>{palette && <motion.div className="palette-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>e.target===e.currentTarget&&setPalette(false)}><motion.div className="palette glass" initial={{opacity:0,y:-14,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-10,scale:.98}} transition={{duration:.18}}><div className="palette-search"><Command size={17}/><input autoFocus placeholder="Where would you like to go?" value={query} onChange={e=>setQuery(e.target.value)}/><kbd>ESC</kbd></div><p className="palette-label">QUICK ACTIONS</p><div className="palette-results">{commands.map((c,i)=><button key={c.label} onClick={c.action} className="palette-item"><span className="palette-item-icon">{i===5 || i===6 ? <ArrowUpRight size={15}/> : i===5 ? <Copy size={15}/> : <ArrowDownRight size={15}/>}</span><span>{c.label}<small>{c.sub}</small></span><ArrowRight className="palette-arrow" size={14}/></button>)}{commands.length===0&&<p className="palette-empty">No matching actions.</p>}</div><div className="palette-foot"><span>Navigate with mouse</span><span><kbd>ESC</kbd> to close</span></div></motion.div></motion.div>}</AnimatePresence>
  </div>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
