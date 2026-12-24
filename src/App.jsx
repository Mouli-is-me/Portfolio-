import { useEffect, useMemo, useRef, useState } from 'react'
import Lenis from 'lenis'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  Cpu,
  ExternalLink,
  Mail,
  Moon,
  Sun,
  Terminal,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import './App.css'

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['What I Build', 'build'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Contact', 'contact'],
]

const projects = [

  {
    name: 'Skill Bridge',
    status: 'Ongoing',
    category: 'Hardware',
    description: 'An initiative for preserving industrial knowledge and transferring practical technician experience through sensor monitoring and AI-assisted guidance.',
    tech: ['ESP32', 'Sensors', 'Python', 'AI', 'Database'],
    live: 'https://mouli-is-me.github.io/Skill-Bridge/',
    featured: true,
    progress: 'Concept and ongoing system development; hardware monitoring and AI guidance remain in progress.',
  },
  {
    name: 'Karthi Kart',
    status: 'Ongoing',
    category: 'Software',
    description: 'A full-stack e-commerce application covering product browsing, management, and shopping workflows.',
    tech: ['React', 'Vite', 'Express.js', 'REST API', 'MySQL'],
    live: 'https://karthi-kart.vercel.app/',
    featured: true,
    progress: 'Ongoing full-stack development with practical exploration of frontend, API, and database integration.',
  },
  {
    name: 'LAST FRONTIER',
    status: 'Completed',
    category: 'Creative',
    description: 'A self-contained 2D tactical browser shooter with canvas gameplay, enemy encounters, weapons, and an interactive military-style HUD.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Canvas API', 'ES Modules'],
    live: 'https://shooting-game-five-inky.vercel.app/',
    featured: true,
    progress: 'Completed and available as a live browser experience.',
  },
  {
    name: 'Atelier AI',
    status: 'Completed',
    category: 'Software',
    description: 'A conversational AI chatbot built with Streamlit and the Groq API.',
    tech: ['Python', 'Streamlit', 'Groq API'],
    live: 'https://atelier-ai-rkj6.onrender.com/',
    featured: false,
    progress: 'Completed and available as a live application.',
  },
  {
    name: 'WriteWise AI',
    status: 'Ongoing',
    category: 'Software',
    description: 'An AI-powered writing assistant focused on helping users improve writing quality, clarity, and progress through an interactive web experience.',
    tech: ['React', 'AI', 'Web App', 'JavaScript'],
    live: 'https://frontend-indol-five-37.vercel.app/progress',
    featured: true,
    progress: 'Ongoing development of the writing interface, AI-assisted features, and progress tracking experience.',
  },
]

const skillGroups = [
  { title: 'Programming', note: 'Independent working skills', skills: ['Python', 'Java', 'JavaScript'], icon: Terminal },
  { title: 'Frontend Development', note: 'Established', skills: ['React', 'HTML', 'CSS', 'Tailwind CSS'], icon: ArrowUpRight },
  { title: 'Backend & Database', note: 'Working knowledge', skills: ['Node.js', 'Express.js', 'MySQL', 'SQLite'], icon: Cpu },
  { title: 'AI & Development Tools', note: 'Working knowledge', skills: ['Streamlit', 'Groq API', 'Git', 'GitHub'], icon: BriefcaseBusiness },
  { title: 'Hardware & IoT', note: 'Areas of exploration', skills: ['ESP32', 'Arduino', 'Sensors', 'Breadboard circuits', 'Soldering', 'Wi-Fi IoT'], icon: Cpu },
]

function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({ eyebrow, title, index }) {
  return (
    <div className="section-heading">
      <span className="section-index">{index}</span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
    </div>
  )
}

function BrandMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 40 32" fill="none" aria-hidden="true">
      <path d="M3 28V4l9.5 12L22 4v24M18 28V4l9.5 12L37 4v24" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="miter" />
    </svg>
  )
}

function FlowingMesh() {
  const canvasRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    let width = 0
    let height = 0
    let frame = 0
    let nodes = []
    const pointer = { x: -1000, y: -1000 }

    const buildNodes = () => {
      const spacing = width < 780 ? 52 : 64
      nodes = []
      for (let y = -spacing; y < height + spacing; y += spacing) {
        for (let x = -spacing; x < width + spacing; x += spacing) {
          const row = Math.round(y / spacing)
          const column = Math.round(x / spacing)
          nodes.push({
            x,
            y,
            originX: x,
            originY: y,
            phase: (row * 12 + column * 7) * 0.17,
          })
        }
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildNodes()
      if (reduceMotion) draw(0)
    }

    const onPointerMove = (event) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
    }

    const onPointerLeave = () => {
      pointer.x = -1000
      pointer.y = -1000
    }

    const draw = (time) => {
      context.clearRect(0, 0, width, height)
      const styles = getComputedStyle(document.documentElement)
      const foreground = styles.getPropertyValue('--foreground').trim()
      const seconds = time * 0.00018
      const maxDistance = width < 780 ? 74 : 92

      nodes.forEach((node) => {
        const waveX = Math.sin(seconds * 2.2 + node.phase) * 5
        const waveY = Math.cos(seconds * 1.8 + node.phase * 1.3) * 5
        node.x = node.originX + waveX
        node.y = node.originY + waveY

        const dx = node.x - pointer.x
        const dy = node.y - pointer.y
        const pointerDistance = Math.hypot(dx, dy)
        if (pointerDistance < 120) {
          const push = (120 - pointerDistance) * 0.018
          node.x += (dx / Math.max(pointerDistance, 1)) * push * 8
          node.y += (dy / Math.max(pointerDistance, 1)) * push * 8
        }
      })

      context.lineWidth = 0.65
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          if (Math.abs(dx) > maxDistance || Math.abs(dy) > maxDistance) continue
          const distance = Math.hypot(dx, dy)
          if (distance < maxDistance) {
            context.strokeStyle = `${foreground}${Math.round((1 - distance / maxDistance) * 22).toString(16).padStart(2, '0')}`
            context.beginPath()
            context.moveTo(nodes[i].x, nodes[i].y)
            context.lineTo(nodes[j].x, nodes[j].y)
            context.stroke()
          }
        }
      }

      context.fillStyle = foreground
      nodes.forEach((node) => {
        context.globalAlpha = 0.38
        context.beginPath()
        context.arc(node.x, node.y, 1.15, 0, Math.PI * 2)
        context.fill()
      })
      context.globalAlpha = 1
      if (!reduceMotion) frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    if (reduceMotion) draw(0)
    else frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [reduceMotion])

  return <canvas ref={canvasRef} className="flowing-mesh" aria-hidden="true" />
}

function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const [activeSection, setActiveSection] = useState('home')
  const [projectFilter, setProjectFilter] = useState('All')
  const [progress, setProgress] = useState(0)
  const [showTop, setShowTop] = useState(false)
  const [navHidden, setNavHidden] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    if (reduceMotion) return
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    let frame
    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [reduceMotion])

  useEffect(() => {
    let previousScrollY = window.scrollY
    const onScroll = () => {
      const currentScrollY = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
      setShowTop(currentScrollY > 700)

      const scrollDelta = currentScrollY - previousScrollY
      if (currentScrollY < 80) {
        setNavHidden(false)
        previousScrollY = currentScrollY
      } else if (scrollDelta > 6) {
        setNavHidden(true)
        previousScrollY = currentScrollY
      } else if (scrollDelta < -6) {
        setNavHidden(false)
        previousScrollY = currentScrollY
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navItems.map(([, id]) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-25% 0px -55%', threshold: [0.05, 0.25, 0.5] }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const filteredProjects = useMemo(
    () => projectFilter === 'All' ? projects : projects.filter((project) => project.category === projectFilter),
    [projectFilter]
  )

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <div className="site-shell">
      <FlowingMesh />
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <header className={`topbar${navHidden ? ' topbar-hidden' : ''}`}>
        <button className="brand" onClick={() => scrollTo('home')} aria-label="Go to home">
          <BrandMark className="brand-mark" />
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, id]) => (
            <button key={id} className={activeSection === id ? 'active' : ''} onClick={() => scrollTo(id)}>
              {label}
            </button>
          ))}
        </nav>
        <div className="nav-actions">
          <Button variant="outline" size="icon" onClick={() => setDark((value) => !value)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>
            {dark ? <Sun /> : <Moon />}
          </Button>
          <Sheet>
            <SheetTrigger className="menu-button" aria-label="Open navigation">
              <span className="menu-lines" />
            </SheetTrigger>
            <SheetContent side="right" className="mobile-sheet">
              <div className="sheet-brand"><BrandMark className="brand-mark" /></div>
              <nav aria-label="Mobile navigation">
                {navItems.map(([label, id], index) => (
                  <SheetClose key={id} className="mobile-nav-link" onClick={() => scrollTo(id)}>
                    <span>0{index + 1}</span>{label}
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main>
        <section id="home" className="hero section-pad">
          <motion.div className="hero-copy" initial={reduceMotion ? false : 'hidden'} animate="visible">
            <motion.p className="hero-kicker" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: 0.1 } } }}>
              <span>CS / BUILD / EXPERIMENT</span>
            </motion.p>
            <motion.h1 variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}>
              <span>MOULEESWARAN</span>
              <strong>M.</strong>
            </motion.h1>
            <motion.p className="hero-role" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: 0.35 } } }}>
              Computer Science Student &amp; Software Developer
            </motion.p>
            <motion.div className="hero-socials" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: 0.42 } } }}>
              <a href="https://github.com/Mouli-is-me" target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight />
              </a>
              <a href="https://www.linkedin.com/in/mouleeswaran-m-a3b214364/" target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight />
              </a>
            </motion.div>
            <motion.div className="hero-tagline" variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { delay: 0.45 } } }}>
              <span>Code.</span><span>Create.</span><span>Innovate.</span>
            </motion.div>
            <motion.p className="hero-intro" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: 0.55 } } }}>
              I build software, experiment with hardware, and turn practical ideas into working projects.
            </motion.p>
            <motion.div className="hero-actions" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: 0.65 } } }}>
              <Button size="lg" onClick={() => scrollTo('projects')}>Explore projects <ArrowDown /></Button>
              <Button size="lg" variant="outline" onClick={() => scrollTo('contact')}>Get in touch</Button>
            </motion.div>
          </motion.div>
        </section>

        <section id="about" className="section-pad">
          <SectionHeading index="01" eyebrow="Identity" title="About me" />
          <Reveal className="about-grid">
            <p className="about-lead">I am at my best when an idea becomes something people can actually use.</p>
            <div className="about-copy">
              <p>I enjoy working across software and hardware, learning through experimentation, and following a problem until it turns into a clear, practical solution.</p>
              <p>My work spans web applications, browser experiences, embedded concepts, and AI-powered tools. I am less interested in collecting technologies than in understanding how they fit together.</p>
            </div>
            <dl className="about-facts">
              <div><dt>Degree</dt><dd>B.E. Computer Science and Engineering</dd></div>
              <div><dt>College</dt><dd>Kamaraj College of Engineering and Technology</dd></div>
              <div><dt>Year</dt><dd>Second year · 2025–2029</dd></div>
            </dl>
          </Reveal>
        </section>

        <section id="build" className="section-pad">
          <SectionHeading index="02" eyebrow="Practice" title="What I build" />
          <div className="build-grid">
            {[
              ['01', 'Software', 'Web applications, full-stack systems, AI-powered apps, and interactive browser experiences.'],
              ['02', 'Hardware', 'ESP32 experimentation, sensor-based systems, embedded concepts, and hardware-software integration.'],
              ['03', 'Creative', 'Browser games, expressive interfaces, experimental digital experiences, and creative technology.'],
            ].map(([num, title, copy], index) => (
              <Reveal key={title} delay={index * 0.08}>
                <article className={`build-card build-${index + 1}`}>
                  <span className="card-num">{num}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <div className="build-symbol" aria-hidden="true">{index === 0 ? '</>' : index === 1 ? 'IO' : '*'}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="skills" className="section-pad">
          <SectionHeading index="03" eyebrow="Toolkit" title="Technical skills" />
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={index * 0.05}>
                <article className="skill-card">
                  <div className="skill-card-head"><group.icon /><span>{group.note}</span></div>
                  <h3>{group.title}</h3>
                  <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects" className="section-pad">
          <SectionHeading index="04" eyebrow="Selected work" title="Projects" />
          <Tabs value={projectFilter} onValueChange={setProjectFilter} className="project-tabs">
            <TabsList>
              {['All', 'Software', 'Hardware', 'Creative'].map((filter) => (
                <TabsTrigger key={filter} value={filter}>{filter}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.name} delay={index * 0.06} className={project.featured ? 'featured-project' : 'extra-project'}>
                <article className="project-card">
                  <div className={`project-visual project-visual-${project.name.toLowerCase().replaceAll(' ', '-')}`}>
                    <span className="project-status">{project.status}</span>
                    <span className="project-monogram">{project.name === 'LAST FRONTIER' ? 'LF' : project.name === 'Karthi Kart' ? 'KK' : project.name === 'Skill Bridge' ? 'SB' : project.name === 'WriteWise AI' ? 'WW' : 'AI'}</span>
                    <div className="project-grid-lines" />
                  </div>
                  <div className="project-content">
                    <p className="project-category">{project.category}</p>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="tech-list">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
                    <div className="project-links">
                      <a className="project-live-link" href={project.live} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink /></a>
                      <Dialog>
                        <DialogTrigger className="project-detail-link">View details</DialogTrigger>
                        <DialogContent className="project-dialog">
                          <DialogHeader>
                            <p className="eyebrow">{project.category} · {project.status}</p>
                            <DialogTitle>{project.name}</DialogTitle>
                          </DialogHeader>
                          <div className="case-study">
                            <div><h4>Problem / Idea</h4><p>{project.description}</p></div>
                            <div><h4>Approach</h4><p>Built as a practical learning project, separating the overall idea from the implementation already available.</p></div>
                            <div><h4>Implementation</h4><p>{project.tech.join(', ')} are used in the project’s technical approach.</p></div>
                            <div><h4>Current progress</h4><p>{project.progress}</p></div>
                          </div>
                          <div className="dialog-actions">
                            <a className="project-live-link" href={project.live} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink /></a>
                            <DialogClose className="project-detail-link">Close</DialogClose>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="experience" className="section-pad">
          <SectionHeading index="05" eyebrow="Journey" title="Experience" />
          <div className="timeline-grid">
            <Reveal className="experience-main">
              <article className="experience-card">
                <div className="experience-meta"><span>Internship</span><span>Completed</span></div>
                <h3>STELLIX PRIVATE LIMITED</h3>
                <p className="role">Full Stack Development Intern</p>
                <p className="duration">15-day internship program</p>
                <p>Completed a 15-day full-stack development internship program, gaining practical exposure to frontend and backend development concepts and technologies.</p>
              </article>
            </Reveal>
            <Reveal className="other-timeline">
              <article className="achievement-card">
                <p className="eyebrow">Leadership</p>
                <h3>Toastmasters</h3>
                <p>Served as Class President for one academic year, developing communication, coordination, and responsibility.</p>
              </article>
              <article className="achievement-card">
                <p className="eyebrow">Hackathon</p>
                <h3>Quantum Hackathon</h3>
                <p>Participated at Rajalakshmi Institute of Technology in a quantum hackathon involving a quantum engine and QUBO optimization.</p>
              </article>
            </Reveal>
          </div>
          <Reveal className="education-card">
            <div><p className="eyebrow">Education</p><h3>Kamaraj College of Engineering and Technology</h3></div>
            <dl>
              <div><dt>Degree</dt><dd>B.E. CSE</dd></div>
              <div><dt>Department</dt><dd>CSE-A</dd></div>
              <div><dt>Period</dt><dd>2025–2029</dd></div>
              <div><dt>CGPA</dt><dd>8.0 · verify latest</dd></div>
            </dl>
          </Reveal>
          <Reveal className="exploring-strip">
            <p className="eyebrow">Currently exploring</p>
            <div>{['AI & Machine Learning', 'Embedded Systems', 'IoT & Industrial Automation', 'Full-stack Development', 'Creative 3D Web'].map((item) => <span key={item}>{item}</span>)}</div>
          </Reveal>
        </section>

        <section id="contact" className="contact-section section-pad">
          <SectionHeading index="06" eyebrow="Connection" title="Let’s build something" />
          <div className="contact-grid">
            <div className="contact-copy">
              <p>Have an idea, a project, or a question? I am always open to a thoughtful conversation.</p>
              <a className="email-link" href="mailto:mmouly441@gmai.com">mmouly441@gmai.com <ArrowUpRight /></a>
              <div className="social-links">
                <a href="https://github.com/Mouli-is-me" target="_blank" rel="noopener noreferrer">GitHub <ExternalLink /></a>
                <a href="https://www.linkedin.com/in/mouleeswaran-m-a3b214364/" target="_blank" rel="noopener noreferrer">LinkedIn <ExternalLink /></a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer>
        <button className="brand footer-brand" onClick={() => scrollTo('home')} aria-label="Back to top"><BrandMark className="brand-mark" /></button>
        <p>© {new Date().getFullYear()} Mouleeswaran M</p>
        <p>Code. Create. Innovate.</p>
      </footer>

      {showTop && (
        <button className="back-to-top" onClick={() => scrollTo('home')} aria-label="Back to top"><ArrowUp /></button>
      )}
    </div>
  )
}

function ContactForm() {
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  return (
    <form
      className="contact-form"
      onSubmit={async (event) => {
        event.preventDefault()
        const form = event.currentTarget
        if (!form.checkValidity()) {
          form.reportValidity()
          return
        }
        const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT
        if (!endpoint) {
          setStatus({ type: 'error', message: 'Email delivery is not configured yet. Please use the direct email link.' })
          return
        }
        setStatus({ type: 'loading', message: 'Sending…' })
        const data = new FormData(form)
        try {
          const response = await fetch(endpoint, {
            method: 'POST',
            body: data,
            headers: { Accept: 'application/json' },
          })
          if (!response.ok) throw new Error('Delivery failed')
          form.reset()
          setStatus({ type: 'success', message: 'Message sent successfully.' })
        } catch {
          setStatus({ type: 'error', message: 'Could not send your message. Please use the direct email link.' })
        }
      }}
    >
      <div className="form-row">
        <label>Name<input name="name" type="text" required minLength={2} autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <label>Subject<input name="subject" type="text" required minLength={3} /></label>
      <label>Message<textarea name="message" required minLength={10} rows={5} /></label>
      <input type="text" name="_gotcha" className="honeypot" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <Button type="submit" size="lg" disabled={status.type === 'loading'}>
        {status.type === 'loading' ? 'Sending…' : 'Send message'} <Mail />
      </Button>
      {status.type !== 'idle' && <p className={`form-status ${status.type}`} role="status">{status.message}</p>}
    </form>
  )
}

export default App
