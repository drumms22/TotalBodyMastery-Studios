import { useState } from 'react'
import { concept } from '../content/site.js'
import ExperienceModal from '../components/experience/ExperienceModal.jsx'
import Icon from '../components/ui/Icon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'

export default function ConceptSection() {
  const [isExperienceOpen, setIsExperienceOpen] = useState(false)

  return (
    <section className="section concept" id={concept.id}>
      <div className="container concept__grid">
        <div>
          <SectionHeading parts={concept.heading} />
          <p>
            {concept.body}{' '}
            <button
              type="button"
              className="concept__more"
              onClick={() => setIsExperienceOpen(true)}
            >
              Learn <span>More</span>
            </button>
          </p>
        </div>
        <ul className="concept__cards">
          {concept.cards.map((card, index) => (
            <li key={card.title} data-reveal="fade" style={{ '--reveal-delay': `${index * 0.1}s` }}>
              <div className="concept__card">
                <Icon name={card.icon} size={38} />
                <span>
                  {card.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {isExperienceOpen ? <ExperienceModal onClose={() => setIsExperienceOpen(false)} /> : null}
    </section>
  )
}
