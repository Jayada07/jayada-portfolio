import { Award, GraduationCap, MessageSquareText, Users } from 'lucide-react'
import { activities, education, experiences, scores } from '../data'
import { Reveal, SectionTitle } from './ui'

const activityIcons = {
  users: Users,
  message: MessageSquareText,
}

export function Experience() {
  return (
    <>
      <section id="experience" className="section experience-section">
        <SectionTitle
          eyebrow="04 / EXPERIENCE"
          title="Where I’ve Gained Experience"
          intro="Hands-on roles that strengthened my technical craft, collaboration and ability to ship working solutions."
        />
        <div className="timeline">
          {experiences.map((item, index) => (
            <Reveal className="timeline-item" key={item.organization} delay={index * 0.06}>
              <div className="timeline-marker">
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="timeline-date">{item.date}</div>
              <div className="timeline-content">
                <span className="organization">{item.organization}</span>
                <h3>{item.role}</h3>
                <p>{item.description}</p>
                <div className="tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="leadership" className="section activities-section">
        <SectionTitle eyebrow="05 / LEADERSHIP" title="Beyond the Code" />
        <div className="activities-grid">
          {activities.map(({ role, organization, text, icon }) => {
            const Icon = activityIcons[icon]
            return (
              <Reveal className="activity-card" key={role}>
                <div className="activity-icon">
                  <Icon />
                </div>
                <div>
                  <span>{organization}</span>
                  <h3>{role}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>
    </>
  )
}

export function Achievements() {
  return (
    <section id="achievements" className="section achievement-section">
      <div className="achievement-grid">
        <div>
          <SectionTitle eyebrow="06 / MILESTONES" title="Academic Highlights" />
          <div className="score-grid">
            {scores.map(([score, label]) => (
              <Reveal className="score-card" key={label}>
                <strong>{score}</strong>
                <span>{label}</span>
                <i />
              </Reveal>
            ))}
          </div>
          <Reveal className="extra-achievement">
            <Award size={22} />
            <div>
              <strong>1st Rank in Physics Section</strong>
              <span>Techneon 2k25</span>
            </div>
          </Reveal>
        </div>
        <Reveal className="education-panel">
          <span className="eyebrow light">EDUCATION</span>
          <GraduationCap size={34} />
          {education.map((item, index) => (
            <article key={item.school}>
              <span className="edu-number">0{index + 1}</span>
              <div>
                <h3>{item.school}</h3>
                <p>{item.degree}</p>
                <span>
                  {item.date} · {item.location}
                </span>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export function Certificates() {
  return (
    <section id="certificates" className="section certificates-section">
      <SectionTitle
        eyebrow="07 / CONTINUOUS LEARNING"
        title="Certifications & Learning"
        intro="A dedicated space for verified coursework and credentials."
      />
      <Reveal className="certificate-placeholder">
        <div className="certificate-art">
          <div>
            <Award />
            <span>Credential</span>
          </div>
        </div>
        <div>
          <span className="placeholder-label">EDITABLE PLACEHOLDER</span>
          <h3>Certificate details coming soon</h3>
          <p>
            No certificate details were listed in the provided resume. Verified titles, issuing organizations, dates
            and credential links can be added here when available.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
