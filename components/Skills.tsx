import ScrollReveal from './ScrollReveal'
import styles from './Skills.module.css'

const categories = [
  {
    label: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS'],
  },
  {
    label: 'Backend',
    skills: ['Node.js', 'Express', 'REST APIs'],
  },
  {
    label: 'Database',
    skills: ['PostgreSQL', 'Prisma ORM', 'Supabase'],
  },
  {
    label: 'Tools',
    skills: ['Git', 'GitHub', 'Figma', 'Linux', 'Vercel'],
  },
]

export default function Skills() {
  return (
    <div className="section-full" id="skills">
      <div className="section-inner">
        <div className="sec-label">Skills</div>
        <ScrollReveal>
          <div className={styles.grid}>
            {categories.map((cat) => (
              <div key={cat.label} className={styles.category}>
                <div className={styles.catLabel}>{cat.label}</div>
                <div className={styles.tags}>
                  {cat.skills.map((s) => (
                    <span key={s} className={styles.tag}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}
