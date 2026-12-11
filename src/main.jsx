import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowUpRight, Github, Linkedin, CodeXml, Mail, Boxes, MessagesSquare, PawPrint, Workflow } from 'lucide-react'
import './styles.css'
import './contact.css'

const github = 'https://github.com/shashank27589-blip'
const email = 'shashank27589@gmail.com'
const socials = [
  ['GitHub', github, Github],
  ['LinkedIn', 'https://www.linkedin.com/in/shashank-kashyap-7b884228a/', Linkedin],
  ['LeetCode', 'https://leetcode.com/u/shashankics64/', CodeXml],
]
const projects = [
  {
    title: 'StockRoom6', icon: Boxes,
    description: 'A multi-company inventory control system. Teams can track stock changes in real time while keeping each company’s records separate.',
    stack: ['React 18', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Prisma', 'BullMQ', 'Socket.IO'],
    demo: 'https://stockroom6-web.onrender.com', label: 'Live staging',
    repo: 'https://github.com/AbhijatPatel/StockRoom6',
  },
  {
    title: 'Agentic RAG IT Support Copilot', icon: Workflow,
    description: 'An IT assistant that searches support documents and uses tools to walk employees through technical issues.',
    stack: ['Python', 'FastAPI', 'LangGraph', 'LangChain', 'Pinecone', 'Docker'],
  },
  {
    title: 'Pet Store Web App', icon: PawPrint,
    description: 'A full-stack storefront for pet supplies. Shoppers can browse the catalog and explore individual products.',
    stack: ['React', 'Node.js', 'MongoDB', 'Vercel'],
    demo: 'https://pet-store-six-nu.vercel.app/', label: 'Live demo',
  },
  {
    title: 'Full-Stack MERN Chat Application', icon: MessagesSquare,
    description: 'A real-time messaging app with authenticated accounts. Saved conversation history lets users pick up where they left off.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'REST APIs'],
  },
]

function trackPointer(event) {
  if (event.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el = event.currentTarget
  const rect = el.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width - .5
  const y = (event.clientY - rect.top) / rect.height - .5
  el.style.setProperty('--rx', -y * 7 + 'deg')
  el.style.setProperty('--ry', x * 9 + 'deg')
  el.style.setProperty('--light', 50 + x * 60 + '%')
}

function Tilt({ children, className }) {
  return <div className={'tilt ' + className} onPointerMove={trackPointer}
    onPointerLeave={e => e.currentTarget.removeAttribute('style')}>{children}</div>
}

function Portrait() {
  const [fallback, setFallback] = useState(false)
  return <Tilt className="portrait">
    <img src={fallback ? '/avatar.svg' : '/profile.jpg'} alt={fallback ? 'Illustrated avatar' : 'Shashank Kashyap'}
      onError={() => setFallback(true)} />
  </Tilt>
}

function Socials() {
  return <div className="socials">{socials.map(([name, url, Icon]) =>
    <a key={name} href={url}><Icon size={19}/>{name}</a>)}</div>
}

function Tags({ items }) {
  return <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
}

function Project({ project: { title, icon: Icon, description, stack, demo, label, repo } }) {
  return <Tilt className="project">
    <Icon size={36} strokeWidth={1.5}/>
    <h3>{title}</h3>
    <p>{description}</p>
    <Tags items={stack}/>
    <div className="actions">
      {demo && <a href={demo}>{label}<ArrowUpRight/></a>}
      <a href={repo || github}><Github size={18}/>{repo ? 'Repository' : 'GitHub profile'}</a>
    </div>
  </Tilt>
}

function App() {
  return <div id="top" onPointerMove={e => {
    if (e.pointerType === 'mouse') {
      e.currentTarget.style.setProperty('--x', e.clientX / innerWidth * 10 + '%')
      e.currentTarget.style.setProperty('--y', e.clientY / innerHeight * 10 + '%')
    }
  }}>
    <div className="canvas" aria-hidden="true"/>
    <header>
      <a className="logo" href="#top" aria-label="Shashank Kashyap home">SK<span>.</span></a>
      <nav><a href="#work">Work</a><a href="#experience">Experience</a><a href="#skills">Skills</a></nav>
      <a href={'mailto:' + email}>Email me <ArrowUpRight/></a>
    </header>
    <main>
      <section className="hero">
        <div>
          <strong>Full-stack developer &amp; AI engineer</strong>
          <h1>Shashank<br/><em>Kashyap</em><span>.</span></h1>
          <p>I build web apps and AI tools that help teams manage inventory, book spaces and solve IT problems.</p>
          <div className="actions">
            <a href="#work">View Projects <ArrowDown/></a>
            <a href="#contact">Contact <Mail/></a>
          </div>
          <Socials/>
        </div>
        <Portrait/>
      </section>
      <section id="work">
        <h2>Selected work</h2>
        <div className="grid">{projects.map(project => <Project key={project.title} project={project}/>)}</div>
      </section>
      <section id="experience">
        <h2>Experience &amp; achievements</h2>
        <div className="role">
          <div><h3>Software Engineering Intern</h3>
            <p>HPCL-Mittal Energy Limited (HMEL)<br/>Bathinda, India · May – June 2026</p></div>
          <p>I built a facility booking assistant with React, TypeScript, SPFx and SharePoint Lists. Employees could reserve resources through chat or a form and manage bookings in one dashboard.</p>
        </div>
        <div className="stats">
          <div><b>650+</b>DSA problems solved</div>
          <div><b>1697</b>Peak LeetCode rating</div>
          <div><b>IIIT Agartala</b>Computer Science &amp; Engineering ’27</div>
        </div>
      </section>
      <section id="skills">
        <h2>Skills</h2>
        <Tags items={['JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Node.js', 'Express', 'Python', 'FastAPI', 'LangGraph', 'LangChain', 'Pinecone', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Git']}/>
      </section>
    </main>
    <footer id="contact">
      <h2>Get in touch</h2>
      <a className="email" href={'mailto:' + email}>{email}<ArrowUpRight/></a>
      <Socials/>
      <a href="https://shashank-kashyap-portfolio.vercel.app/">Shashank Kashyap <ArrowUpRight size={17}/></a>
    </footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>)
