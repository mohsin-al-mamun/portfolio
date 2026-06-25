'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useTheme } from './ThemeProvider'
import styles from './Navbar.module.css'

const navLinks = [
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const { isDark, toggle } = useTheme()
  const [active, setActive] = useState('')
  const [scrollPct, setScrollPct] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement
      const total = scrollHeight - clientHeight
      setScrollPct(total > 0 ? (scrollTop / total) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    navLinks.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1))
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(href.slice(1)) },
        { rootMargin: '-30% 0px -60% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return (
    <header className={styles.nav}>
      <div
        className={styles.progress}
        style={{ width: `${scrollPct}%` }}
        aria-hidden="true"
      />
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
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={active === href.slice(1) ? styles.activeLink : undefined}
                  aria-current={active === href.slice(1) ? 'location' : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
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
