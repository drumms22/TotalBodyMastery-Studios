import { useScrollReveal } from '../hooks/useScrollReveal.js'
import AudienceSection from '../sections/AudienceSection.jsx'
import ConceptSection from '../sections/ConceptSection.jsx'
import FaqSection from '../sections/FaqSection.jsx'
import FinalCtaSection from '../sections/FinalCtaSection.jsx'
import HeroSection from '../sections/HeroSection.jsx'
import HowItWorksSection from '../sections/HowItWorksSection.jsx'
import LaunchSection from '../sections/LaunchSection.jsx'
import PricingSection from '../sections/PricingSection.jsx'

export default function HomePage() {
  useScrollReveal()

  return (
    <main id="main" tabIndex={-1}>
      <HeroSection />
      <ConceptSection />
      <AudienceSection />
      <HowItWorksSection />
      <PricingSection />
      <LaunchSection />
      <FinalCtaSection />
      <FaqSection />
    </main>
  )
}
