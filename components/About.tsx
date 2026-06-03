import ScrollReveal from './ScrollReveal'
import styles from './About.module.css'

export default function About() {
  return (
    <div className="section-full" id="about">
      <div className="section-inner">
        <div className="sec-label">About Me</div>
        <ScrollReveal>
          <div className={styles.grid}>
            <div className={styles.text}>
              <p>
                I&apos;m <strong>Mohsin Al-Mamun</strong>, a full-stack web developer based in{' '}
                <strong>Bangladesh</strong>, focused on building meaningful digital products — from
                Islamic educational tools to personal productivity apps.
              </p>
              <p>
                My stack of choice is{' '}
                <strong>Next.js, TypeScript, Tailwind CSS, Prisma, and Supabase</strong>. I care
                deeply about clean architecture, thoughtful UI, and shipping things that actually
                work.
              </p>
            </div>
            <div className={styles.photo} aria-label="Photo placeholder">
              <div className={styles.placeholder}>
                <div className={styles.init}>M.</div>
                <div className={styles.label}>// photo here</div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}
