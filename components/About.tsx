import ScrollReveal from './ScrollReveal'

export default function About() {
  return (
    <div className="section-full" id="about">
      <div className="section-inner">
        <div className="sec-label">About Me</div>
        <ScrollReveal>
          <div className="about-grid">
            <div className="about-text">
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
            <div className="about-photo" aria-label="Photo placeholder">
              <div className="about-photo-placeholder">
                <div className="about-photo-init">M.</div>
                <div className="about-photo-lbl">// photo here</div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}
