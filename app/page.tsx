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
      <Hero headline={hero.data.headline} intro={hero.data.intro} role={hero.data.role} />
      <About heading={hero.data.aboutHeading} intro={hero.data.aboutIntro} />
      <MarqueeStrip focus={hero.data.focus} />
      <Skills intro={hero.data.skillsIntro} />
      <AiSection intro={hero.data.aiIntro} />
      <DevopsSection />
      <Projects projects={projects} />
      <Experience />
      <Education />
      <Contact intro={hero.data.contactIntro} />
      <Footer intro={hero.data.footerIntro} />
    </main>
  )
}
