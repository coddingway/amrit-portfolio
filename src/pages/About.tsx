import AboutHero from '../components/about/AboutHero'
import ExperienceTimeline from '../components/about/ExperienceTimeline'
import EducationSection from '../components/about/EducationSection'
import AboutCTA from '../components/about/AboutCTA'
import { useSeo } from '../lib/seo'

/**
 * About page — Steps 13–16
 *
 * Step 13 ✅  AboutHero          (headline, typewriter role, stats, glass avatar card)
 * Step 14 ✅  ExperienceTimeline (vertical timeline, glass cards, GSAP stagger)
 * Step 15 ✅  EducationSection   (education + certifications, glassmorphism)
 * Step 16 ✅  AboutCTA           (Calendly booking + contact link)
 */
export default function About() {
  useSeo({
    title: 'About — Amrit Podder, Frontend Lead',
    description: 'From Notepad to AI agents: 11+ years as a frontend engineer and lead. Career timeline, skills, toolkit and how I work with design and product teams.',
    path: '/about',
    type: 'profile',
    image: '/amrit-podder.jpg',
    imageAlt: 'Portrait of Amrit Podder',
  })
  return (
    <main>
      <AboutHero />
      <ExperienceTimeline />
      <EducationSection />
      <AboutCTA />
    </main>
  )
}
