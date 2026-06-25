import Link from 'next/link'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div>
        <div className={`${styles.eyebrow} fade-up delay-1`}>
          // Full-Stack Developer · Bangladesh
        </div>
        <div className={`${styles.name} fade-up delay-2`}>Mohsin Al-Mamun</div>
        <h1 className={`${styles.headline} fade-up delay-3`}>
          Turning ideas into fast,<br />production-ready web applications.
        </h1>
        <p className={`${styles.sub} fade-up delay-4`}>
          I enjoy building products that feel fast and effortless to use — engineering them
          from the data layer up. My focus is clean architecture, intentional performance,
          and code that works well today and stays maintainable tomorrow.
        </p>
        <div className={`${styles.btns} fade-up delay-4`}>
          <Link href="#projects" className={styles.primary}>View Projects</Link>
          <Link href="/cv.pdf" className={styles.secondary}>Download CV</Link>
        </div>
      </div>

      <div className={`${styles.code} fade-up delay-6`} aria-hidden="true">
        <div className={styles.window}>
          <div className={styles.bar}>
            <div className={styles.dot} style={{ background: '#FF5F57' }} />
            <div className={styles.dot} style={{ background: '#FEBC2E' }} />
            <div className={styles.dot} style={{ background: '#28C840' }} />
            <span className={styles.file}>app/garden/page.tsx</span>
          </div>
          <div className={styles.body}>
            <div className={styles.ln}><span className={styles.num}>1</span><span className={styles.kw}>import </span><span className={styles.pn}>{'{ '}</span><span className={styles.vr}>createClient</span><span className={styles.pn}>{' } '}</span><span className={styles.kw}>from </span><span className={styles.str}>&apos;@/lib/supabase&apos;</span></div>
            <div className={styles.ln}><span className={styles.num}>2</span><span className={styles.kw}>import </span><span className={styles.pn}>{'{ '}</span><span className={styles.ty}>PlantGrid</span><span className={styles.pn}>{' } '}</span><span className={styles.kw}>from </span><span className={styles.str}>&apos;@/components&apos;</span></div>
            <div className={styles.ln}><span className={styles.num}>3</span></div>
            <div className={styles.ln}><span className={styles.num}>4</span><span className={styles.kw}>export default async function </span><span className={styles.fn}>Page</span><span className={styles.pn}>{'() {'}</span></div>
            <div className={styles.ln}><span className={styles.num}>5</span><span className={styles.kw}>&nbsp;&nbsp;const </span><span className={styles.vr}>db</span><span className={styles.op}> = </span><span className={styles.fn}>createClient</span><span className={styles.pn}>()</span></div>
            <div className={styles.ln}><span className={styles.num}>6</span><span className={styles.kw}>&nbsp;&nbsp;const </span><span className={styles.pn}>{'{ data: '}</span><span className={styles.vr}>plants</span><span className={styles.pn}>{' } = '}</span><span className={styles.kw}>await </span><span className={styles.vr}>db</span></div>
            <div className={styles.ln}><span className={styles.num}>7</span><span className={styles.op}>&nbsp;&nbsp;&nbsp;&nbsp;.</span><span className={styles.fn}>from</span><span className={styles.pn}>(</span><span className={styles.str}>&apos;plants&apos;</span><span className={styles.pn}>)</span></div>
            <div className={styles.ln}><span className={styles.num}>8</span><span className={styles.op}>&nbsp;&nbsp;&nbsp;&nbsp;.</span><span className={styles.fn}>select</span><span className={styles.pn}>(</span><span className={styles.str}>&apos;id, photo_url&apos;</span><span className={styles.pn}>)</span></div>
            <div className={styles.ln}><span className={styles.num}>9</span></div>
            <div className={styles.ln}><span className={styles.num}>10</span><span className={styles.kw}>&nbsp;&nbsp;return </span><span className={styles.pn}>&lt;</span><span className={styles.ty}>PlantGrid</span><span className={styles.pn}> </span><span className={styles.fn}>plants</span><span className={styles.op}>={'{'}</span><span className={styles.vr}>plants</span><span className={styles.pn}> ?? []</span><span className={styles.op}>{'}'}</span><span className={styles.pn}> /&gt;</span></div>
            <div className={styles.ln}><span className={styles.num}>11</span><span className={styles.pn}>{'}'}</span></div>
          </div>
        </div>
        <div className={styles.term}>
          <div className={styles.termDot} style={{ background: '#28C840' }} />
          <span className={styles.termText}>
            ~$ <span>next build</span>&nbsp;&nbsp;✓ compiled in 2.3s<span className={`${styles.cursor} hero-cursor`} />
          </span>
        </div>
      </div>
    </section>
  )
}
