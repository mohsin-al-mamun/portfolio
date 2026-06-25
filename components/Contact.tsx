'use client'

import ScrollReveal from './ScrollReveal'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <div className="section-full" id="contact">
      <div className="section-inner">
        <div className="sec-label">Contact</div>
        <ScrollReveal>
          <div className={styles.availability}>
            <div className={styles.availDot} aria-hidden="true" />
            <span className={styles.availText}>Available for new opportunities</span>
            <div className={styles.openTo}>
              <span>Full-time</span>
              <span>Remote</span>
              <span>Freelance</span>
            </div>
          </div>
          <div className={styles.grid}>
            <div className={styles.items}>
              <div className={styles.item}>
                <svg className={styles.icon} xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span className={styles.text}>oxgmohsin@gmail.com</span>
              </div>
              <a href="https://github.com/mohsin-al-mamun" className={styles.item} target="_blank" rel="noopener noreferrer">
                <svg className={styles.icon} xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <span className={styles.text}>github.com/mohsin-al-mamun</span>
              </a>
              <div className={styles.item}>
                <svg className={styles.icon} xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className={styles.text}>Bangladesh</span>
              </div>
            </div>

            <form className={styles.form} action="#" onSubmit={(e) => e.preventDefault()}>
              <label className="sr-only" htmlFor="contact-name">Your name</label>
              <input id="contact-name" className={styles.field} type="text" placeholder="Your name" required />

              <label className="sr-only" htmlFor="contact-email">Your email</label>
              <input id="contact-email" className={styles.field} type="email" placeholder="Your email" required />

              <label className="sr-only" htmlFor="contact-message">Your message</label>
              <textarea id="contact-message" className={styles.field} placeholder="Your message..." required />

              <button type="submit" className={styles.submit}>Send Message</button>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}
