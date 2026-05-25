import Hero from '../components/Hero'
import Services from '../components/Services'
import Gallery from '../components/Gallery'
import CTA from '../components/CTA'
import Stats from '../components/Stats'
import WhyChooseUs from '../components/WhyChooseUs'
import VideoSection from '../components/VideoSection'
import Process from '../components/Process'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import Newsletter from '../components/Newsletter'
import InstagramGallery from '../components/InstagramGallery'
import Brands from '../components/Brands'
import Projects from '../components/Projects'

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <Stats />
      <Services />
      <WhyChooseUs />
      <VideoSection />
      <Process />
      <Projects />
      <Gallery />
      <Brands />
      <Testimonials />
      <InstagramGallery />
      <FAQ />
      <Newsletter />
      <CTA />
    </main>
  )
}
