import { useState } from 'react'
import ArrowRight from 'lucide-react/icons/arrow-right'
import { howItWorks } from '../content/site.js'
import ExperienceModal from '../components/experience/ExperienceModal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'

export default function HowItWorksSection() {
  const [isExperienceOpen, setIsExperienceOpen] = useState(false)

  return (
    <section className="section how" id={howItWorks.id}>
      <div className="how__topline" aria-hidden="true" />
      <div className="how__media" aria-hidden="true">
        <img src="/weights_sm.png" alt="" width="562" height="562" />
      </div>
      <div className="how__content">
        <SectionHeading parts={howItWorks.heading} />
        <div className="how__flow">
          <ol className="how__steps">
            {howItWorks.steps.map((step, index) => (
              <li key={step.title} data-reveal style={{ '--reveal-delay': `${index * 0.12}s` }}>
                <article>
                  <span>{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
                {index < howItWorks.steps.length - 1 ? (
                  <ArrowRight className="how__arrow" aria-hidden="true" size={18} />
                ) : null}
              </li>
            ))}
          </ol>
          <div className="how__more-slot">
            <button type="button" className="how__more" onClick={() => setIsExperienceOpen(true)}>
              Learn <span>More</span>
            </button>
          </div>
        </div>
      </div>
      {isExperienceOpen ? <ExperienceModal onClose={() => setIsExperienceOpen(false)} /> : null}
    </section>
  )
}
