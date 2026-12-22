import { useState } from 'react'
import { audience } from '../content/site.js'
import AudienceModal from '../components/audience/AudienceModal.jsx'
import Icon from '../components/ui/Icon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'

export default function AudienceSection() {
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  return (
    <section className="section audience" id={audience.id}>
      <div className="container audience__grid">
        <div>
          <SectionHeading parts={audience.heading} />
          <p>
            {audience.body}{' '}
            <button type="button" className="audience__more" onClick={() => setIsDetailOpen(true)}>
              Learn <span>More</span>
            </button>
          </p>
        </div>
        <ul className="audience__groups">
          {audience.groups.map((group) => (
            <li key={group.title}>
              <Icon name={group.icon} size={28} />
              <span>{group.title}</span>
            </li>
          ))}
        </ul>
      </div>
      {isDetailOpen ? <AudienceModal onClose={() => setIsDetailOpen(false)} /> : null}
    </section>
  )
}
