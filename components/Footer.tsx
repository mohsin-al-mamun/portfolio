import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer>
      <div className={styles.inner}>
        <span className={styles.copy}>© 2026 Mohsin. Built with Next.js.</span>
        <div className={styles.links}>
          <a href="https://github.com/mohsin-al-mamun" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/mohsin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://twitter.com/mohsin" target="_blank" rel="noopener noreferrer">Twitter</a>
        </div>
      </div>
    </footer>
  )
}
