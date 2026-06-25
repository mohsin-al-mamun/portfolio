import Image from 'next/image'
import ProjectGrid from './ProjectGrid'
import styles from './Projects.module.css'

const projects = [
  {
    title: 'Plantarium',
    desc: 'Rooftop garden journal with photo uploads, plant tracking, and variety management.',

    highlights: [
      'Photo upload via Supabase storage with instant preview',
      'Plant and variety tracking with custom categorization',
      'Authenticated accounts with protected routes',
    ],
    tags: ['Next.js 15', 'Supabase', 'Prisma', 'Tailwind'],
    preview: '/preview-plantarium.png',
    live: 'https://plantarium-peach.vercel.app/',
    github: 'https://github.com/mohsin-al-mamun/plantarium',
  },
  {
    title: 'DevMap',
    desc: 'Complete ordered roadmap to senior engineer level — React, Next.js, DSA, system design, databases, AI, and security.',

    highlights: [
      'Structured learning path from junior to senior engineer',
      'Covers React, Next.js, DSA, system design, databases, security',
      'Clean reading experience built for focused, linear study',
    ],
    tags: ['Next.js', 'TypeScript', 'CSS'],
    preview: '/preview-devmap-2.png',
    live: 'https://developers-road-map.vercel.app/',
    github: 'https://github.com/mohsin-al-mamun/developers-road-map',
  },
  {
    title: 'Internals',
    desc: 'Interactive deep-learning platform for PostgreSQL, MongoDB, Redis, Linux, and Docker — 133 lessons across 4 progressive tracks.',

    highlights: [
      '133 lessons across 4 progressive tracks',
      'Covers PostgreSQL, MongoDB, Redis, Linux, Docker internals',
      'Designed as a complete self-study platform with structured progression',
    ],
    tags: ['Next.js', 'TypeScript', 'CSS'],
    preview: '/preview-internals.png',
    live: 'https://internals-beta.vercel.app/',
    github: 'https://github.com/mohsin-al-mamun/internals',
  },
]

export default function Projects() {
  return (
    <div className="section-full" id="projects">
      <div className="section-inner">
        <div className="sec-label">Featured Projects</div>
        <ProjectGrid>
          {projects.map((p, i) => (
            <article
              key={p.title}
              className={styles.card}
              style={{ '--i': i } as React.CSSProperties}
            >
              <div className={styles.preview} aria-hidden="true">
                <Image
                  src={p.preview}
                  alt={`${p.title} screenshot`}
                  width={1280}
                  height={800}
                  className={styles.previewImg}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                />
              </div>
              <div className={styles.body}>
                <div className={styles.title}>{p.title}</div>
                <div className={styles.desc}>{p.desc}</div>
                <ul className={styles.highlights}>
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className={styles.tags}>
                  {p.tags.map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
                <div className={styles.links}>
                  <a href={p.live} className={`${styles.link} live-btn`} target="_blank" rel="noopener noreferrer">Live ↗</a>
                  <a href={p.github} className={styles.link} target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
              </div>
            </article>
          ))}
        </ProjectGrid>
      </div>
    </div>
  )
}
