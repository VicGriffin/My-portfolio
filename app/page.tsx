import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import AiSection from "@/components/ai-section"
import DevopsSection from "@/components/devops-section"
import Projects from "@/components/projects"
import Experience from "@/components/experience"
import Education from "@/components/education"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import MarqueeStrip from "@/components/marquee-strip"
import { cms } from "@/lib/cms"

export default async function Home() {
  const [entries, hero] = await Promise.all([cms.getEntries("projects"), cms.getEntry("hero", "home")])
  if (!hero) throw new Error("Hero content is missing")
  const projects = entries.map((entry) => entry.data).sort((a, b) => a.order - b.order)
  return (
    <main className="site-shell">
      <Hero headline={hero.data.headline} />
      <About />
      <MarqueeStrip />
      <Skills />
      <AiSection />
      <DevopsSection />
      <Projects projects={projects} />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </main>
  )
}
