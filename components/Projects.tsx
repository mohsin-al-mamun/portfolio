import Image from 'next/image'
import ScrollReveal from './ScrollReveal'
import styles from './Projects.module.css'

const projects = [
  {
    title: 'Plantarium',
    desc: 'Rooftop garden journal with photo uploads, plant tracking, and variety management.',
    tags: ['Next.js 15', 'Supabase', 'Prisma', 'Tailwind'],
    preview: '/preview-plantarium.png',
    live: 'https://plantarium-peach.vercel.app/',
    github: 'https://github.com/mohsin-al-mamun/plantarium',
  },
  {
    title: 'DevMap',
    desc: 'Complete ordered roadmap to senior engineer level — React, Next.js, DSA, system design, databases, AI, and security.',
    tags: ['Next.js', 'TypeScript', 'CSS'],
    preview: '/preview-devmap.png',
    live: 'https://developers-road-map.vercel.app/',
    github: 'https://github.com/mohsin-al-mamun/developers-road-map',
  },
  {
    title: 'MBook',
    desc: 'Personal library tracker for Islamic texts, literature, and history with auth.',
    tags: ['Next.js', 'Prisma', 'BetterAuth', 'TypeScript'],
    preview: null,
    bars: [75, 60, 80],
    live: '#',
    github: '#',
  },
  {
    title: 'Watch Journal',
    desc: 'Watch collection tracker with CSS watch faces, journal entries, and specs grid.',
    tags: ['React 19', 'Vite', 'CSS Modules'],
    preview: null,
    bars: [85, 50, 65],
    live: '#',
    github: '#',
  },
]

export default function Projects() {
  return (
    <div className="section-full" id="projects">
      <div className="section-inner">
        <div className="sec-label">Featured Projects</div>
        <div className={styles.grid}>
          {projects.map((p) => (
            <ScrollReveal key={p.title}>
              <article className={styles.card}>
                <div className={styles.preview} aria-hidden="true">
                  {p.preview ? (
                    <Image
                      src={p.preview}
                      alt={`${p.title} screenshot`}
                      width={1280}
                      height={800}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                    />
                  ) : (
                    <div className={styles.previewInner}>
                      {(p.bars ?? []).map((w, i) => (
                        <div key={i} className={styles.bar} style={{ width: `${w}%` }} />
                      ))}
                    </div>
                  )}
                </div>
                <div className={styles.body}>
                  <div className={styles.title}>{p.title}</div>
                  <div className={styles.desc}>{p.desc}</div>
                  <div className={styles.tags}>
                    {p.tags.map((t) => (
                      <span key={t} className={styles.tag}>{t}</span>
                    ))}
                  </div>
                  <div className={styles.links}>
                    <a href={p.live} className={styles.link} target="_blank" rel="noopener noreferrer">Live ↗</a>
                    <a href={p.github} className={styles.link} target="_blank" rel="noopener noreferrer">GitHub</a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  )
}
