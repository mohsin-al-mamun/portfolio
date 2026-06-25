import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
// import Experience from '@/components/Experience'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        {/* <Experience /> */}
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
