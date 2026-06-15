'use client'

import Link from 'next/link'
import { useTheme } from './ThemeProvider'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { isDark, toggle } = useTheme()

  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <div className={styles.logo}>
          <svg width="36" height="40" viewBox="0 0 36 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="18" cy="16" r="14" stroke="var(--bg4)" strokeWidth="1.2" />
            <path d="M4 31 L4 5 L18 19 L32 5 L32 31" fill="var(--light)" stroke="var(--light)" strokeWidth="0.5" strokeLinejoin="round" />
            <path d="M12 31 L24 31" stroke="var(--bg)" strokeWidth="5.5" />
            <circle cx="18" cy="35" r="3.5" fill="#F4031B" className={styles.logoDot} />
          </svg>
          <span className={styles.logoName}>Al-Mamun</span>
        </div>

        <nav aria-label="Primary navigation">
          <ul className={styles.links}>
            <li><Link href="#about">About</Link></li>
            <li><Link href="#projects">Projects</Link></li>
            <li><Link href="#skills">Skills</Link></li>
            <li><Link href="#contact">Contact</Link></li>
          </ul>
        </nav>

        <button
          className={styles.toggle}
          onClick={toggle}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <div className={styles.dot} style={{ background: isDark ? 'var(--bg4)' : '#F4031B' }} />
          <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
        </button>
      </div>
    </header>
  )
}
