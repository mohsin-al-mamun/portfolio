import ScrollReveal from './ScrollReveal'
import styles from './Experience.module.css'

const experiences = [
  {
    role: 'Full-Stack Developer',
    company: 'Independent / Freelance',
    duration: '2024 — Present',
    achievements: [
      'Designed and shipped 3 full-stack web applications to production',
      'Built Internals — 133-lesson interactive learning platform across 4 progressive tracks',
      'Built DevMap — structured developer roadmap used as a public reference',
      'Built Plantarium — photo-driven garden journal with Supabase storage and auth',
      'Implemented authentication, file uploads, and role-based access across all projects',
      'Maintained high Lighthouse performance and accessibility scores across all deployments',
    ],
  },
]


export default function Experience() {
  return (
    <div className="section-full" id="experience">
      <div className="section-inner">
        <div className="sec-label">Experience</div>
        <ScrollReveal>
          <div className={styles.timeline}>
            {experiences.map((exp) => (
              <div key={exp.company} className={styles.entry}>
                <div className={styles.meta}>
                  <span className={styles.duration}>{exp.duration}</span>
                </div>
                <div className={styles.content}>
                  <div className={styles.role}>{exp.role}</div>
                  <div className={styles.company}>{exp.company}</div>
                  <ul className={styles.list}>
                    {exp.achievements.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>


        </ScrollReveal>
      </div>
    </div>
  )
}
