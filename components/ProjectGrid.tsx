'use client'

import { useEffect, useRef } from 'react'
import styles from './Projects.module.css'

export default function ProjectGrid({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const grid = ref.current
    if (!grid) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          grid.classList.add(styles.visible)
          observer.unobserve(grid)
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(grid)
    return () => observer.disconnect()
  }, [])

  return <div ref={ref} className={styles.grid}>{children}</div>
}
