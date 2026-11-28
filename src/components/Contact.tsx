import { FormEvent, useState } from 'react'
import { ArrowUpRight, Github, Mail, Phone } from 'lucide-react'
import { email, githubUrl, githubUser, phone, phoneHref } from '../data'
import { Reveal } from './ui'

type Fields = { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const empty: Fields = { name: '', email: '', subject: '', message: '' }

function validate(data: Fields): Errors {
  const errors: Errors = {}
  if (data.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Enter a valid email address.'
  if (data.subject.trim().length < 3) errors.subject = 'Add a short subject.'
  if (data.message.trim().length < 12) errors.message = 'Please write a little more detail.'
  return errors
}

export function Contact() {
  const [fields, setFields] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'success'>('idle')

  const set = (key: keyof Fields) => (event: { target: { value: string } }) => {
    setFields((prev) => ({ ...prev, [key]: event.target.value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
    setStatus('idle')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next = validate(fields)
    setErrors(next)
    if (Object.keys(next).length) return
    const subject = encodeURIComponent(fields.subject)
    const body = encodeURIComponent(
      `Hi Jayada,\n\n${fields.message}\n\nFrom: ${fields.name}\nEmail: ${fields.email}`,
    )
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
    setStatus('success')
    setFields(empty)
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-wrap">
        <Reveal className="contact-copy">
          <span className="eyebrow light">08 / SAY HELLO</span>
          <h2>
            Have an Idea?
            <br />
            Let’s Connect.
          </h2>
          <p>I’m open to internships, collaborative projects and conversations about AI, data and meaningful digital products.</p>
          <div className="contact-list">
            <a href={`mailto:${email}`}>
              <Mail size={19} />
              <span>
                Email
                <strong>{email}</strong>
              </span>
            </a>
            <a href={phoneHref}>
              <Phone size={19} />
              <span>
                Phone
                <strong>{phone}</strong>
              </span>
            </a>
            <a href={githubUrl} target="_blank" rel="noreferrer">
              <Github size={19} />
              <span>
                GitHub
                <strong>{githubUser}</strong>
              </span>
            </a>
          </div>
        </Reveal>
        <Reveal>
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <label>
                Your name
                <input name="name" type="text" value={fields.name} onChange={set('name')} placeholder="Full name" aria-invalid={Boolean(errors.name)} />
                {errors.name && <em className="field-error">{errors.name}</em>}
              </label>
              <label>
                Your email
                <input name="email" type="email" value={fields.email} onChange={set('email')} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} />
                {errors.email && <em className="field-error">{errors.email}</em>}
              </label>
            </div>
            <label>
              Subject
              <input name="subject" type="text" value={fields.subject} onChange={set('subject')} placeholder="What would you like to discuss?" aria-invalid={Boolean(errors.subject)} />
              {errors.subject && <em className="field-error">{errors.subject}</em>}
            </label>
            <label>
              Message
              <textarea name="message" rows={5} value={fields.message} onChange={set('message')} placeholder="Tell me a little about your idea..." aria-invalid={Boolean(errors.message)} />
              {errors.message && <em className="field-error">{errors.message}</em>}
            </label>
            <button className="button form-button" type="submit">
              Send message <ArrowUpRight size={18} />
            </button>
            {status === 'success' ? (
              <span className="form-note success">Message ready — your email app should open with the details filled in.</span>
            ) : (
              <span className="form-note">Opens your default email app. No form data is stored.</span>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
