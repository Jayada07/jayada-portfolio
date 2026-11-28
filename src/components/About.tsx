import { useEffect, useRef, useState } from 'react'
import { MapPin, Quote } from 'lucide-react'
import { stats } from '../data'
import { Reveal, SectionTitle } from './ui'

function useCountUp(value: number, decimals: number, start: boolean) {
  const [shown, setShown] = useState('0')
  useEffect(() => {
    if (!start) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(value.toFixed(decimals))
      return
    }
    const duration = 1100
    const origin = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min((now - origin) / duration, 1)
      const eased = 1 - (1 - t) ** 3
      setShown((value * eased).toFixed(decimals))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [decimals, start, value])
  return shown
}

function Stat({ value, suffix, decimals, label }: (typeof stats)[number]) {
  const ref = useRef<HTMLDivElement>(null)
  const [start, setStart] = useState(false)
  const shown = useCountUp(value, decimals, start)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStart(true)
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref}>
      <strong>
        {shown}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="about-grid">
        <div className="about-copy">
          <SectionTitle eyebrow="01 / INTRODUCTION" title="A Little About Me" />
          <Reveal>
            <p className="lead">
              I’m a third-year B.Tech Computer Science student specializing in Artificial Intelligence & Data Science
              at Pimpri Chinchwad University, with a <strong>CGPA of 8.48.</strong>
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              My work sits at the intersection of intelligent systems and useful digital experiences. From healthcare
              and education to smart-campus products, I’ve built academic and internship projects using React, Django,
              FastAPI, Python and modern machine-learning workflows.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p>
              I enjoy learning alongside others, contributing to technical communities and turning complex ideas into
              clear, practical applications.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <a className="text-link" href="#experience">
              Follow my journey →
            </a>
          </Reveal>
        </div>
        <Reveal className="stats-panel">
          <div className="quote-mark">
            <Quote />
          </div>
          <p>Curious mind. Thoughtful code. Useful outcomes.</p>
          <div className="stat-grid">
            {stats.map((item) => (
              <Stat key={item.label} {...item} />
            ))}
          </div>
          <div className="location-line">
            <MapPin size={16} /> Pune, Maharashtra
          </div>
        </Reveal>
      </div>
    </section>
  )
}
