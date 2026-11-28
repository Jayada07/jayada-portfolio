import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { email, navItems, resumeHref } from '../data'
import { useTheme } from '../theme'

export function Navbar({
  menuOpen,
  setMenuOpen,
  activeId,
  onOpenPalette,
}: {
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
  activeId: string
  onOpenPalette: () => void
}) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Jayada Ashutosh Jodh home">
        <span>JJ</span>
        <i />
      </a>
      <nav className={menuOpen ? 'open' : ''} aria-label="Primary navigation">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={activeId === item.id ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <div className="nav-tools">
        <button className="icon-button" onClick={onOpenPalette} aria-label="Open command palette" title="Command palette">
          <kbd>Ctrl K</kbd>
        </button>
        <button className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>
        <a className="nav-cta ghost" href={resumeHref} download="Jayada_Ashutosh_Jodh_Resume.pdf">
          Resume
        </a>
        <a className="nav-cta" href={`mailto:${email}`}>
          Say hello <ArrowUpRight size={16} />
        </a>
      </div>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  )
}
