import { FormEvent, KeyboardEvent, useRef, useState } from 'react'
import { email, githubUrl, linkedinUrl, phone, projects, resumeHref, skillGroups } from '../data'
import { Reveal, SectionTitle, scrollToId } from './ui'

type Line = { type: 'in' | 'out' | 'sys'; text: string }

const helpText = `available commands
  about      who I am
  skills     tech I work with
  projects   selected work
  experience roles and internships
  contact    how to reach me
  resume     open resume PDF
  github     open GitHub
  whoami     short identity
  clear      reset this terminal
  help       show this list`

function runCommand(raw: string): { lines: Line[]; action?: () => void } {
  const cmd = raw.trim().toLowerCase()
  if (!cmd) return { lines: [] }
  if (cmd === 'help') return { lines: [{ type: 'out', text: helpText }] }
  if (cmd === 'clear') return { lines: [] }
  if (cmd === 'whoami') {
    return { lines: [{ type: 'out', text: 'Jayada Ashutosh Jodh — B.Tech CSE (AI & Data Science), Pimpri Chinchwad University.' }] }
  }
  if (cmd === 'about') {
    return {
      lines: [
        {
          type: 'out',
          text: 'AI & Data Science student (CGPA 8.48) building ML systems and full-stack products in Pune. Open to internships in AI/ML and software development.',
        },
      ],
      action: () => scrollToId('about'),
    }
  }
  if (cmd === 'skills') {
    const list = skillGroups.map((group) => `${group.title}: ${group.skills.map((s) => s.name).join(', ')}`).join('\n')
    return { lines: [{ type: 'out', text: list }], action: () => scrollToId('skills') }
  }
  if (cmd === 'projects') {
    const list = projects.map((p) => `${p.number}  ${p.title}  [${p.category}]`).join('\n')
    return { lines: [{ type: 'out', text: list }], action: () => scrollToId('projects') }
  }
  if (cmd === 'experience') {
    return {
      lines: [
        {
          type: 'out',
          text: 'TEDxPCU 2026 — Digital Platform Coordinator\nIEEE EMBS Pune Section — AI/ML Intern\nSyntecxHub — AI & Data Science Intern',
        },
      ],
      action: () => scrollToId('experience'),
    }
  }
  if (cmd === 'contact') {
    return {
      lines: [{ type: 'out', text: `${email}\n${phone}\n${githubUrl}\n${linkedinUrl}` }],
      action: () => scrollToId('contact'),
    }
  }
  if (cmd === 'resume') {
    return {
      lines: [{ type: 'sys', text: 'opening resume…' }],
      action: () => window.open(resumeHref, '_blank', 'noopener,noreferrer'),
    }
  }
  if (cmd === 'github') {
    return {
      lines: [{ type: 'sys', text: 'opening github.com/Jayada07…' }],
      action: () => window.open(githubUrl, '_blank', 'noopener,noreferrer'),
    }
  }
  return { lines: [{ type: 'sys', text: `command not found: ${raw}. try "help".` }] }
}

export function DevTerminal() {
  const [lines, setLines] = useState<Line[]>([
    { type: 'sys', text: 'jayada@portfolio — botanical shell v1.0' },
    { type: 'out', text: 'type `help` to list commands. try `about`, `skills`, `projects`, `contact`.' },
  ])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [histIndex, setHistIndex] = useState(-1)
  const scroller = useRef<HTMLDivElement>(null)

  const submit = (event?: FormEvent) => {
    event?.preventDefault()
    const input = value
    if (!input.trim()) return
    const result = runCommand(input)
    if (input.trim().toLowerCase() === 'clear') {
      setLines([])
    } else {
      setLines((prev) => [...prev, { type: 'in', text: input }, ...result.lines])
    }
    setHistory((prev) => [...prev, input])
    setHistIndex(-1)
    setValue('')
    result.action?.()
    requestAnimationFrame(() => {
      if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight
    })
  }

  const onKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (!history.length) return
      const next = histIndex < 0 ? history.length - 1 : Math.max(histIndex - 1, 0)
      setHistIndex(next)
      setValue(history[next])
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (histIndex < 0) return
      const next = histIndex + 1
      if (next >= history.length) {
        setHistIndex(-1)
        setValue('')
      } else {
        setHistIndex(next)
        setValue(history[next])
      }
    }
  }

  return (
    <section className="section terminal-section" id="terminal">
      <SectionTitle
        eyebrow="01B / INTERACTIVE"
        title="Open a terminal"
        intro="A small developer console. Type a command the way you would in a real shell."
      />
      <Reveal>
        <div className="dev-terminal">
          <div className="term-chrome">
            <span />
            <span />
            <span />
            <em>guest@jayada:~</em>
          </div>
          <div className="term-body" ref={scroller}>
            {lines.map((line, i) => (
              <pre key={`${i}-${line.text.slice(0, 12)}`} className={`term-line ${line.type}`}>
                {line.type === 'in' ? `❯ ${line.text}` : line.text}
              </pre>
            ))}
            <form onSubmit={submit} className="term-input-row">
              <span>❯</span>
              <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={onKey}
                aria-label="Terminal command"
                autoComplete="off"
                spellCheck={false}
                placeholder="help"
              />
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
