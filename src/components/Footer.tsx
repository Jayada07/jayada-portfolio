import { ArrowUp } from 'lucide-react'
import { SocialLinks } from './ui'

export function Footer() {
  return (
    <footer>
      <a className="brand footer-brand" href="#home">
        <span>JJ</span>
        <i />
      </a>
      <p>Designed & built with curiosity by Jayada Ashutosh Jodh.</p>
      <SocialLinks compact />
    </footer>
  )
}

export function BackToTop({ visible }: { visible: boolean }) {
  if (!visible) return null
  return (
    <a className="back-to-top" href="#home" aria-label="Back to top">
      <ArrowUp size={18} />
    </a>
  )
}
