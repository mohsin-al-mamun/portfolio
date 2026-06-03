import Link from 'next/link'

export default function Hero() {
  return (
    <section className="hero">
      <div>
        <div className="hero-eyebrow fade-up delay-1">// Full-Stack Developer · Bangladesh</div>
        <div className="hero-name fade-up delay-2">Mohsin Al-Mamun</div>
        <h1 className="hero-title fade-up delay-3">
          Thoughtful code<br />for a <em>noisy web.</em>
        </h1>
        <p className="hero-sub fade-up delay-4">
          I design and develop modern web applications — clean code, sharp UX, and real shipped products.
        </p>
        <div className="hero-btns fade-up delay-5">
          <Link href="#projects" className="btn-primary">View Projects</Link>
          <Link href="/cv.pdf" className="btn-secondary">Download CV</Link>
        </div>
      </div>

      <div className="code-wrap fade-up delay-5" aria-hidden="true">
        <div className="code-window">
          <div className="code-bar">
            <div className="code-dot" style={{ background: '#FF5F57' }} />
            <div className="code-dot" style={{ background: '#FEBC2E' }} />
            <div className="code-dot" style={{ background: '#28C840' }} />
            <span className="code-file">portfolio/page.tsx</span>
          </div>
          <div className="code-body">
            <div className="ln"><span className="lnum">1</span><span className="kw">import </span><span className="vr">{'{ '}</span><span className="ty">NextPage</span><span className="vr">{' }'}</span><span className="kw"> from </span><span className="str">&apos;next&apos;</span></div>
            <div className="ln"><span className="lnum">2</span><span className="kw">import </span><span className="ty">Stack</span><span className="kw"> from </span><span className="str">&apos;@/components&apos;</span></div>
            <div className="ln"><span className="lnum">3</span></div>
            <div className="ln"><span className="lnum">4</span><span className="kw">const </span><span className="fn">skills</span><span className="op"> = </span><span className="pn">[</span></div>
            <div className="ln"><span className="lnum">5</span><span className="str">&nbsp;&nbsp;&apos;Next.js&apos;</span><span className="pn">,</span><span className="str"> &apos;TypeScript&apos;</span><span className="pn">,</span></div>
            <div className="ln"><span className="lnum">6</span><span className="str">&nbsp;&nbsp;&apos;Tailwind&apos;</span><span className="pn">,</span><span className="str"> &apos;Prisma&apos;</span><span className="pn">,</span></div>
            <div className="ln"><span className="lnum">7</span><span className="str">&nbsp;&nbsp;&apos;Supabase&apos;</span><span className="pn">,</span><span className="str"> &apos;React&apos;</span></div>
            <div className="ln"><span className="lnum">8</span><span className="pn">]</span></div>
            <div className="ln"><span className="lnum">9</span></div>
            <div className="ln"><span className="lnum">10</span><span className="kw">export default function </span><span className="fn">Page</span><span className="pn">{'() {'}</span></div>
            <div className="ln"><span className="lnum">11</span><span className="kw">&nbsp;&nbsp;return </span><span className="pn">(</span></div>
            <div className="ln"><span className="lnum">12</span><span className="pn">&nbsp;&nbsp;&nbsp;&nbsp;&lt;</span><span className="ty">Stack</span><span className="pn"> </span><span className="fn">skills</span><span className="op">={'{'}</span><span className="vr">skills</span><span className="op">{'}'}</span><span className="pn"> /&gt;</span></div>
            <div className="ln"><span className="lnum">13</span><span className="pn">&nbsp;&nbsp;)</span></div>
            <div className="ln"><span className="lnum">14</span><span className="pn">{'}'}</span></div>
          </div>
        </div>
        <div className="code-footer">
          <div className="terminal-dot" />
          <span className="terminal-text">
            ~$ <span>next dev</span> --ready on localhost:3000<span className="cursor" />
          </span>
        </div>
      </div>
    </section>
  )
}
