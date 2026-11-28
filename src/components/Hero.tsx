import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, Sparkles } from 'lucide-react'
import { portraitSrc, pythonSnippet, resumeHref, roles } from '../data'
import { SocialLinks } from './ui'

const badges = [
  { label: 'Python', className: 'b-python' },
  { label: 'React', className: 'b-react' },
  { label: 'AI/ML', className: 'b-aiml' },
  { label: 'Java', className: 'b-java' },
  { label: 'Data Science', className: 'b-ds' },
]

function useTypedRoles() {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const full = roles[index]
    const delay = deleting ? 36 : text === full ? 1600 : 72
    const timer = window.setTimeout(() => {
      if (!deleting) {
        const next = full.slice(0, text.length + 1)
        setText(next)
        if (next === full) setDeleting(true)
        return
      }
      const next = full.slice(0, Math.max(text.length - 1, 0))
      setText(next)
      if (next.length === 0) {
        setDeleting(false)
        setIndex((i) => (i + 1) % roles.length)
      }
    }, delay)
    return () => window.clearTimeout(timer)
  }, [deleting, index, text])

  return text
}

function ParticleField() {
  return (
    <div className="particle-field" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => (
        <span key={i} style={{ '--i': i } as CSSProperties} />
      ))}
    </div>
  )
}

function HeroTerminal() {
  const [shown, setShown] = useState('')
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) {
      setShown(pythonSnippet)
      return
    }
    let i = 0
    const timer = window.setInterval(() => {
      i += 1
      setShown(pythonSnippet.slice(0, i))
      if (i >= pythonSnippet.length) window.clearInterval(timer)
    }, 16)
    return () => window.clearInterval(timer)
  }, [reduce])

  return (
    <div className="hero-terminal">
      <div className="term-chrome">
        <span />
        <span />
        <span />
        <em>jayada.py</em>
      </div>
      <pre>
        <code>{shown}</code>
        <b className="caret" />
      </pre>
    </div>
  )
}

export function Hero() {
  const typed = useTypedRoles()
  const reduce = useReducedMotion()
  const visualRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [light, setLight] = useState({ x: 50, y: 45 })

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce) return
    const rect = visualRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: x * 12, y: y * 10 })
    setLight({ x: (x + 0.5) * 100, y: (y + 0.5) * 100 })
  }

  const onLeave = () => {
    setTilt({ x: 0, y: 0 })
    setLight({ x: 50, y: 45 })
  }

  return (
    <section id="home" className="hero">
      <div className="hero-gradient" aria-hidden="true" />
      <ParticleField />
      <motion.div
        className="hero-copy"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero-kicker">
          <span className="status-live">
            <span className="status-dot" />
            Available for internships
          </span>
        </div>
        <h1>
          Hi, I’m <em>Jayada Ashutosh Jodh.</em>
        </h1>
        <h2 className="typed-line" aria-live="polite">
          <span>{typed}</span>
          <b className="caret" />
        </h2>
        <p>
          A Computer Science undergraduate passionate about AI, machine learning and full-stack development. I enjoy
          turning ideas into practical digital solutions.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">
            Explore my work <ArrowDownRight size={18} />
          </a>
          <a className="button secondary" href={resumeHref} download="Jayada_Ashutosh_Jodh_Resume.pdf">
            Download resume
          </a>
        </div>
        <SocialLinks />
        <HeroTerminal />
      </motion.div>

      <div
        className="hero-visual"
        ref={visualRef}
        style={{ '--light-x': `${light.x}%`, '--light-y': `${light.y}%` } as CSSProperties}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        aria-label="Illustrated developer avatar inspired by Jayada Ashutosh Jodh"
      >
        <div className="orbit-ring ring-a" aria-hidden="true" />
        <div className="orbit-ring ring-b" aria-hidden="true" />
        <div className="orbit-ring ring-c" aria-hidden="true" />

        {badges.map((badge, i) => (
          <span
            key={badge.label}
            className={`glass-badge ${badge.className}`}
            style={{ transform: `translate(${tilt.x * (0.45 + i * 0.08)}px, ${tilt.y * (0.32 + i * 0.05)}px)` }}
          >
            <motion.span
              animate={reduce ? undefined : { y: [0, i % 2 === 0 ? -7 : 7, 0] }}
              transition={{ duration: 5 + i * 0.35, repeat: Infinity, ease: 'easeInOut' }}
            >
              {badge.label}
            </motion.span>
          </span>
        ))}

        <div
          className="portrait-tilt"
          style={{
            transform: `translate3d(${tilt.x * 0.32}px, ${tilt.y * 0.24}px, 0) rotateX(${-tilt.y * 0.3}deg) rotateY(${tilt.x * 0.3}deg)`,
          }}
        >
          <motion.div
            className="portrait-frame"
            initial={reduce ? false : { clipPath: 'circle(0% at 50% 48%)', opacity: 0 }}
            animate={{ clipPath: 'circle(78% at 50% 48%)', opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          >
            <img src={portraitSrc} alt="Soft illustrated developer character inspired by Jayada Ashutosh Jodh" />
          </motion.div>
        </div>

        <div className="image-caption">
          <Sparkles size={17} />
          <span>
            Currently
            <strong>Learning, Building & Growing</strong>
          </span>
        </div>

        <svg className="botanical botanical-one" viewBox="0 0 110 180" aria-hidden="true">
          <path d="M85 172C62 130 64 73 91 14M74 128C48 126 29 111 19 87M76 102C96 92 105 73 105 52M69 78C48 69 40 49 41 27" />
          <ellipse cx="31" cy="93" rx="9" ry="19" transform="rotate(-48 31 93)" />
          <ellipse cx="96" cy="66" rx="8" ry="18" transform="rotate(35 96 66)" />
          <ellipse cx="47" cy="42" rx="8" ry="18" transform="rotate(-30 47 42)" />
        </svg>
      </div>
      <a href="#about" className="scroll-note">
        <span>Scroll to explore</span>
        <ArrowDownRight size={16} />
      </a>
    </section>
  )
}
