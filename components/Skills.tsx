import ScrollReveal from './ScrollReveal'

const skills = [
  {
    name: 'Next.js',
    level: 'Expert',
    pct: 92,
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#F2F2F2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    level: 'Advanced',
    pct: 85,
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="#3178C6" strokeWidth="1.5" />
        <path d="M9 15.5V9h6M9 12h4" stroke="#3178C6" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    level: 'Expert',
    pct: 90,
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 6h16M4 10h16M4 14h10M4 18h6" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'React',
    level: 'Expert',
    pct: 88,
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'Prisma ORM',
    level: 'Advanced',
    pct: 82,
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5z" stroke="#F2F2F2" strokeWidth="1.5" />
        <path d="M8 12h8M12 8v8" stroke="#F4031B" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Supabase',
    level: 'Advanced',
    pct: 78,
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2C8 2 4 6 4 10c0 5.25 8 12 8 12s8-6.75 8-12c0-4-4-8-8-8z" stroke="#3ECF8E" strokeWidth="1.5" />
        <circle cx="12" cy="10" r="3" stroke="#3ECF8E" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    level: 'Proficient',
    pct: 75,
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2l-7 4v6c0 5.25 3 8.75 7 10 4-1.25 7-4.75 7-10V6l-7-4z" stroke="#8CC84B" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'HTML / CSS',
    level: 'Expert',
    pct: 95,
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="#E34F26" strokeWidth="1.5" />
        <path d="M8 8h8l-1 9-3 1-3-1-.5-4h5" stroke="#E34F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function Skills() {
  return (
    <div className="section-full" id="skills">
      <div className="section-inner">
        <div className="sec-label">Skills</div>
        <div className="skills-grid">
          {skills.map((s) => (
            <ScrollReveal key={s.name}>
              <div className="skill">
                <div className="skill-top">
                  <div className="skill-icon" aria-hidden="true">{s.icon}</div>
                  <span className="skill-name">{s.name}</span>
                </div>
                <div className="skill-track" role="progressbar" aria-valuenow={s.pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${s.name} proficiency`}>
                  <div className="skill-fill" style={{ width: `${s.pct}%` }} />
                </div>
                <div className="skill-lvl">{s.level}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  )
}
