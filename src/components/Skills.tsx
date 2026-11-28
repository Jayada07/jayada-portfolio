import { useState } from 'react'
import { BrainCircuit, Code2, Database, Figma, Layers3 } from 'lucide-react'
import { skillGroups } from '../data'
import { Reveal, SectionTitle } from './ui'

const icons = {
  code: Code2,
  layers: Layers3,
  brain: BrainCircuit,
  figma: Figma,
  database: Database,
}

const nodes = skillGroups.flatMap((group) => group.skills.map((skill) => ({ ...skill, group: group.title })))

const positions = [
  [50, 50],
  [22, 28],
  [78, 24],
  [16, 58],
  [84, 52],
  [32, 82],
  [68, 80],
  [50, 16],
  [10, 42],
  [90, 38],
  [40, 34],
  [60, 64],
  [28, 48],
  [74, 68],
  [46, 72],
  [58, 30],
  [18, 74],
  [82, 16],
  [70, 42],
  [38, 18],
  [54, 88],
  [12, 22],
  [88, 76],
  [24, 14],
]

export function Skills() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <section id="skills" className="section skills-section">
      <SectionTitle
        eyebrow="02 / CAPABILITIES"
        title="My Tech Stack"
        intro="The languages, frameworks and foundations I use to move an idea from concept to working product."
      />

      <Reveal className="constellation-card">
        <div className="constellation" role="list" aria-label="Skills constellation">
          <svg viewBox="0 0 100 100" className="constellation-lines" aria-hidden="true">
            {nodes.map((node, i) => {
              const [x, y] = positions[i + 1] ?? [50, 50]
              return <line key={node.name} x1="50" y1="50" x2={x} y2={y} />
            })}
          </svg>
          <span className="constellation-core">AI & DS</span>
          {nodes.map((node, i) => {
            const [x, y] = positions[i + 1] ?? [50, 50]
            return (
              <button
                key={node.name}
                type="button"
                role="listitem"
                className={`star ${active === node.name ? 'on' : ''}`}
                style={{ left: `${x}%`, top: `${y}%` }}
                onMouseEnter={() => setActive(node.name)}
                onFocus={() => setActive(node.name)}
                onMouseLeave={() => setActive(null)}
                onBlur={() => setActive(null)}
              >
                {node.name}
              </button>
            )
          })}
        </div>
        <p className="constellation-hint">
          {active ? `${active}` : 'Hover a node to highlight a skill from my stack.'}
        </p>
      </Reveal>

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = icons[group.icon]
          return (
            <Reveal key={group.title} delay={index * 0.05} className={`skill-card skill-${index + 1}`}>
              <div className="card-icon">
                <Icon size={21} />
              </div>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span key={skill.name}>{skill.name}</span>
                ))}
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
