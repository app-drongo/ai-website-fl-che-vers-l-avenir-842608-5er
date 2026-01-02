import Hero from '@/components/sections/home/Hero'
import Features from '@/components/sections/home/Features'
import Timeline from '@/components/sections/home/Timeline'
import Testimonials from '@/components/sections/home/Testimonials'
import Contact from '@/components/sections/home/Contact'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="about">
        <Features />
      </section>
      <section id="features">
        <Timeline />
      </section>
      <section id="timeline">
        <Testimonials />
      </section>
      <section id="testimonials">
        <Contact />
      </section>
    </>
  )
}