import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, BrainCircuit, ExternalLink, Github, MapPin, TerminalSquare, X } from 'lucide-react'
import { projects, type ProjectCategory } from '../data'
import { Reveal, SectionTitle } from './ui'

const filters: Array<'All' | ProjectCategory> = ['All', 'AI/ML', 'Web Development', 'Software']

const icons = {
  univone: MapPin,
  skinsense: BrainCircuit,
  edubridge: BookOpen,
  drivelegal: TerminalSquare,
}

function Preview({ kind }: { kind: string }) {
  if (kind === 'ai') {
    return (
      <div className="preview-art ai">
        <div className="preview-scan" />
        <code>resnet18.forward(image)</code>
      </div>
    )
  }
  if (kind === 'web') {
    return (
      <div className="preview-art web">
        <b />
        <b />
        <b />
      </div>
    )
  }
  if (kind === 'mobile') {
    return (
      <div className="preview-art mobile">
        <div className="phone">
          <i />
          <em />
        </div>
      </div>
    )
  }
  return (
    <div className="preview-art erp">
      <div className="erp-row" />
      <div className="erp-row short" />
      <div className="erp-grid">
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [openId, setOpenId] = useState<string | null>(null)
  const visible = projects.filter((p) => filter === 'All' || p.categories.includes(filter as ProjectCategory))
  const open = projects.find((p) => p.id === openId)

  useEffect(() => {
    const handler = (event: Event) => {
      const id = (event as CustomEvent<string>).detail
      setOpenId(id)
      setFilter('All')
    }
    window.addEventListener('open-project', handler)
    return () => window.removeEventListener('open-project', handler)
  }, [])

  useEffect(() => {
    if (!openId) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenId(null)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [openId])

  return (
    <section id="projects" className="section projects-section">
      <SectionTitle
        light
        eyebrow="03 / SELECTED WORK"
        title="Things I’ve Built"
        intro="A selection of products where thoughtful interfaces meet practical engineering and applied AI."
      />
      <div className="project-filters">
        {filters.map((item) => (
          <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="projects-grid">
        {visible.map((project) => {
          const Icon = icons[project.id]
          return (
            <Reveal key={project.id} className={`project-card ${project.tone}`}>
              <button className="project-hit" onClick={() => setOpenId(project.id)} aria-label={`Open ${project.title}`}>
                <div className="project-visual">
                  <span>{project.number}</span>
                  <Preview kind={project.preview} />
                  <Icon size={42} strokeWidth={1.25} className="project-icon" />
                  <div className="visual-grid" />
                </div>
                <div className="project-content">
                  <div className="project-topline">
                    <span>{project.category}</span>
                    <ExternalLink size={16} />
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </button>
              <div className="project-actions">
                <button type="button" onClick={() => setOpenId(project.id)}>
                  View details <ExternalLink size={15} />
                </button>
                {project.github ? (
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <Github size={16} /> GitHub
                  </a>
                ) : (
                  <span className="link-placeholder">Repository link not provided</span>
                )}
              </div>
            </Reveal>
          )
        })}
      </div>
      <p className="editable-note">Project-specific live demos and repository links can be added as they become public.</p>

      <AnimatePresence>
        {open && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpenId(null)}>
            <motion.article
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setOpenId(null)} aria-label="Close project details">
                <X size={18} />
              </button>
              <div className={`modal-visual ${open.tone}`}>
                <Preview kind={open.preview} />
              </div>
              <span className="eyebrow">{open.category}</span>
              <h3 id="project-modal-title">{open.title}</h3>
              <p>{open.details}</p>
              <ul>
                {open.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="tags">
                {open.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-actions">
                {open.github ? (
                  <a href={open.github} target="_blank" rel="noreferrer">
                    <Github size={16} /> GitHub
                  </a>
                ) : (
                  <span className="link-placeholder">Repository link not provided</span>
                )}
                {open.demo ? (
                  <a href={open.demo} target="_blank" rel="noreferrer">
                    <ExternalLink size={15} /> Live demo
                  </a>
                ) : (
                  <span className="demo-soon">Demo link not provided</span>
                )}
                <a href="#contact" onClick={() => setOpenId(null)}>
                  Discuss this project
                </a>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
