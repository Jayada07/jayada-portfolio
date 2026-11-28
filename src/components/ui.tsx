import { type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Github, Linkedin } from 'lucide-react'
import { githubUrl, linkedinUrl } from '../data'

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionTitle({
  eyebrow,
  title,
  intro,
  light = false,
}: {
  eyebrow: string
  title: string
  intro?: string
  light?: boolean
}) {
  return (
    <Reveal className={`section-heading ${light ? 'light' : ''}`}>
      <span className={`eyebrow ${light ? 'light' : ''}`}>{eyebrow}</span>
      <h2 className="anim-heading">{title}</h2>
      {intro && <p>{intro}</p>}
    </Reveal>
  )
}

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`social-links ${compact ? 'compact' : ''}`}>
      <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="Jayada on GitHub">
        <Github size={18} />
        {!compact && <span>GitHub</span>}
      </a>
      <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="Jayada on LinkedIn">
        <Linkedin size={18} />
        {!compact && <span>LinkedIn</span>}
      </a>
    </div>
  )
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
