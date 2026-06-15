import Link from 'next/link'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div>
        <div className={`${styles.eyebrow} fade-up delay-1`}>// Full-Stack Developer · Bangladesh</div>
        <div className={`${styles.name} fade-up delay-2`}>Mohsin Al-Mamun</div>
        <h1 className={`${styles.title} fade-up delay-3`}>
          Thoughtful code<br />for a <em>noisy web.</em>
        </h1>
        <p className={`${styles.sub} fade-up delay-4`}>
          I design and develop modern web applications — clean code, sharp UX, and real shipped products.
        </p>
        <div className={`${styles.btns} fade-up delay-5`}>
          <Link href="#projects" className={styles.primary}>View Projects</Link>
          <Link href="/cv.pdf" className={styles.secondary}>Download CV</Link>
        </div>
      </div>

      <div className={`${styles.code} fade-up delay-5`} aria-hidden="true">
        <div className={styles.window}>
          <div className={styles.bar}>
            <div className={styles.dot} style={{ background: '#FF5F57' }} />
            <div className={styles.dot} style={{ background: '#FEBC2E' }} />
            <div className={styles.dot} style={{ background: '#28C840' }} />
            <span className={styles.file}>portfolio/page.tsx</span>
          </div>
          <div className={styles.body}>
            <div className={styles.ln}><span className={styles.num}>1</span><span className={styles.kw}>import </span><span className={styles.vr}>{'{ '}</span><span className={styles.ty}>NextPage</span><span className={styles.vr}>{' }'}</span><span className={styles.kw}> from </span><span className={styles.str}>&apos;next&apos;</span></div>
            <div className={styles.ln}><span className={styles.num}>2</span><span className={styles.kw}>import </span><span className={styles.ty}>Stack</span><span className={styles.kw}> from </span><span className={styles.str}>&apos;@/components&apos;</span></div>
            <div className={styles.ln}><span className={styles.num}>3</span></div>
            <div className={styles.ln}><span className={styles.num}>4</span><span className={styles.kw}>const </span><span className={styles.fn}>skills</span><span className={styles.op}> = </span><span className={styles.pn}>[</span></div>
            <div className={styles.ln}><span className={styles.num}>5</span><span className={styles.str}>&nbsp;&nbsp;&apos;Next.js&apos;</span><span className={styles.pn}>,</span><span className={styles.str}> &apos;TypeScript&apos;</span><span className={styles.pn}>,</span></div>
            <div className={styles.ln}><span className={styles.num}>6</span><span className={styles.str}>&nbsp;&nbsp;&apos;Tailwind&apos;</span><span className={styles.pn}>,</span><span className={styles.str}> &apos;Prisma&apos;</span><span className={styles.pn}>,</span></div>
            <div className={styles.ln}><span className={styles.num}>7</span><span className={styles.str}>&nbsp;&nbsp;&apos;Supabase&apos;</span><span className={styles.pn}>,</span><span className={styles.str}> &apos;React&apos;</span></div>
            <div className={styles.ln}><span className={styles.num}>8</span><span className={styles.pn}>]</span></div>
            <div className={styles.ln}><span className={styles.num}>9</span></div>
            <div className={styles.ln}><span className={styles.num}>10</span><span className={styles.kw}>export default function </span><span className={styles.fn}>Page</span><span className={styles.pn}>{'() {'}</span></div>
            <div className={styles.ln}><span className={styles.num}>11</span><span className={styles.kw}>&nbsp;&nbsp;return </span><span className={styles.pn}>(</span></div>
            <div className={styles.ln}><span className={styles.num}>12</span><span className={styles.pn}>&nbsp;&nbsp;&nbsp;&nbsp;&lt;</span><span className={styles.ty}>Stack</span><span className={styles.pn}> </span><span className={styles.fn}>skills</span><span className={styles.op}>={'{'}</span><span className={styles.vr}>skills</span><span className={styles.op}>{'}'}</span><span className={styles.pn}> /&gt;</span></div>
            <div className={styles.ln}><span className={styles.num}>13</span><span className={styles.pn}>&nbsp;&nbsp;)</span></div>
            <div className={styles.ln}><span className={styles.num}>14</span><span className={styles.pn}>{'}'}</span></div>
          </div>
        </div>
        <div className={styles.term}>
          <div className={styles.termDot} />
          <span className={styles.termText}>
            ~$ <span>next dev</span> --ready on localhost:3000<span className={`${styles.cursor} hero-cursor`} />
          </span>
        </div>
      </div>
    </section>
  )
}
