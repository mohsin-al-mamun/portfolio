'use client'

import Link from 'next/link'
import { useTheme } from './ThemeProvider'

export default function Navbar() {
  const { isDark, toggle } = useTheme()

  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="nav-logo-wrap">
          <svg width="36" height="40" viewBox="0 0 36 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="18" cy="16" r="14" stroke="var(--bg4)" strokeWidth="1.2" />
            <path d="M4 31 L4 5 L18 19 L32 5 L32 31" fill="var(--light)" stroke="var(--light)" strokeWidth="0.5" strokeLinejoin="round" />
            <path d="M12 31 L24 31" stroke="var(--bg)" strokeWidth="5.5" />
            <circle cx="18" cy="35" r="3.5" fill="#F4031B" />
          </svg>
          <span className="nav-logo-name">Al-Mamun</span>
        </div>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            <li><Link href="#about">About</Link></li>
            <li><Link href="#projects">Projects</Link></li>
            <li><Link href="#skills">Skills</Link></li>
            <li><Link href="#contact">Contact</Link></li>
          </ul>
        </nav>

        <button
          className="nav-toggle"
          onClick={toggle}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <div
            className="toggle-dot"
            style={{ background: isDark ? 'var(--bg4)' : '#F4031B' }}
          />
          <span>{isDark ? 'Dark' : 'Light'}</span>
        </button>
      </div>
    </header>
  )
}
