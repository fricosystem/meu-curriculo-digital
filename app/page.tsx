import { Navbar } from '@/components/resume/navbar'
import { Hero } from '@/components/resume/hero'
import { About } from '@/components/resume/about'
import { Skills } from '@/components/resume/skills'
import { Experience } from '@/components/resume/experience'
import { Education } from '@/components/resume/education'
import { Contact } from '@/components/resume/contact'
import { Footer } from '@/components/resume/footer'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
