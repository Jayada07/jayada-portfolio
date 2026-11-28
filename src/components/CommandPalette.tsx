import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, FileDown, FolderGit2, Moon, Search, Sun } from 'lucide-react'
import { githubUrl, navItems, projects, resumeHref } from '../data'
import { scrollToId } from './ui'
import { useTheme } from '../theme'

type PaletteItem = {
  id: string
  label: string
  hint: string
  icon: 'nav' | 'project' | 'action'
  run: () => void
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { theme, toggleTheme } = useTheme()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  const items = useMemo<PaletteItem[]>(() => {
    const base: PaletteItem[] = [
      ...navItems.map((item) => ({
        id: `nav-${item.id}`,
        label: item.label,
        hint: `Go to ${item.label}`,
        icon: 'nav' as const,
        run: () => {
          scrollToId(item.id)
          onClose()
        },
      })),
      ...projects.map((project) => ({
        id: `project-${project.id}`,
        label: project.title,
        hint: 'Open project',
        icon: 'project' as const,
        run: () => {
          scrollToId('projects')
          window.dispatchEvent(new CustomEvent('open-project', { detail: project.id }))
          onClose()
        },
      })),
      {
        id: 'resume',
        label: 'Download resume',
        hint: 'PDF',
        icon: 'action',
        run: () => {
          window.open(resumeHref, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'github',
        label: 'Open GitHub',
        hint: 'Jayada07',
        icon: 'action',
        run: () => {
          window.open(githubUrl, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'theme',
        label: theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode',
        hint: 'Theme',
        icon: 'action',
        run: () => {
          toggleTheme()
          onClose()
        },
      },
    ]
    const q = query.trim().toLowerCase()
    if (!q) return base
    return base.filter((item) => `${item.label} ${item.hint}`.toLowerCase().includes(q))
  }, [onClose, query, theme, toggleTheme])

  useEffect(() => {
    setActive(0)
  }, [query, open])

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setActive((i) => Math.min(i + 1, Math.max(items.length - 1, 0)))
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault()
        setActive((i) => Math.max(i - 1, 0))
      }
      if (event.key === 'Enter' && items[active]) {
        event.preventDefault()
        items[active].run()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, items, onClose, open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="palette"
            role="dialog"
            aria-label="Command palette"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="palette-search">
              <Search size={16} />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search pages, projects, actions…"
                aria-label="Search commands"
              />
              <kbd>esc</kbd>
            </div>
            <div className="palette-list" role="listbox">
              {items.length === 0 && <p className="palette-empty">No matches.</p>}
              {items.map((item, index) => (
                <button
                  key={item.id}
                  className={`cmd-item ${index === active ? 'active' : ''}`}
                  onMouseEnter={() => setActive(index)}
                  onClick={item.run}
                >
                  <span className="cmd-icon">
                    {item.id === 'theme' ? (
                      theme === 'light' ? <Moon size={15} /> : <Sun size={15} />
                    ) : item.id === 'resume' ? (
                      <FileDown size={15} />
                    ) : item.icon === 'project' ? (
                      <FolderGit2 size={15} />
                    ) : (
                      <ArrowUpRight size={15} />
                    )}
                  </span>
                  <span>{item.label}</span>
                  <em>{item.hint}</em>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
