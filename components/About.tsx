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
                I&apos;m <strong>Mohsin Al-Mamun</strong>, a full-stack developer based in{' '}
                <strong>Bangladesh</strong>. I gravitate toward problems where the front and back of
                a system have to work in tight coordination — where a UX decision reshapes the query,
                and the schema design constrains what&apos;s possible in the UI.
              </p>
              <p>
                My stack is <strong>Next.js, TypeScript, Tailwind CSS, Prisma, and Supabase</strong>.
                I write code with the assumption it will outlive the feature that prompted it —
                which means clear types, honest abstractions, and nothing clever for its own sake.
              </p>
              <p>
                I&apos;m drawn to products that solve a real problem for a specific person. What I
                build tends to be small enough for one engineer to understand completely, fast enough
                to stay out of the user&apos;s way, and solid enough to run unsupervised.
              </p>
            </div>
            <div className={styles.photo}>
              <img src="/photo.png" alt="Mohsin Al-Mamun" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}
