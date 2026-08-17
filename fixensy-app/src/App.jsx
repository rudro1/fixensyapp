import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TrustedClients from './components/TrustedClients.jsx'
import Services from './components/Services.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import GlobalReach from './components/GlobalReach.jsx'
import Testimonial from './components/Testimonial.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'
import useReveal from './hooks/useReveal.js'

export default function App() {
  useReveal()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedClients />
        <Services />
        <WhyChooseUs />
        <GlobalReach />
        <Testimonial />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
