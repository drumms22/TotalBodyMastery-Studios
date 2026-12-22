import { useEffect, useRef, useState } from 'react'
import { faq } from '../content/site.js'
import EquipmentModal from '../components/equipment/EquipmentModal.jsx'
import Icon from '../components/ui/Icon.jsx'

function topicCount(topicId) {
  return faq.items.filter((item) => item.topic === topicId).length
}

function FaqItem({ item, startOpen, topic, onOpenEquipment }) {
  const ref = useRef(null)

  useEffect(() => {
    if (startOpen && ref.current) ref.current.open = true
  }, [startOpen])

  return (
    <details ref={ref} name={topic}>
      <summary>{item.question}</summary>
      <p>{item.answer}</p>
      {onOpenEquipment ? (
        <button type="button" className="faq__equipment" onClick={onOpenEquipment}>
          {faq.equipmentLink.lead} <span>{faq.equipmentLink.accent}</span>
        </button>
      ) : null}
    </details>
  )
}

export default function FaqSection() {
  const [topic, setTopic] = useState(faq.topics[0].id)
  const [isEquipmentOpen, setIsEquipmentOpen] = useState(false)
  const items = faq.items.filter((item) => item.topic === topic)

  return (
    <section className="section faq" id={faq.id}>
      <div className="container">
        <div className="faq__layout">
          <h2>{faq.title}</h2>
          <div className="faq__topics" role="tablist" aria-label={faq.topicsLabel}>
            <p className="faq__topics-label">{faq.topicsLabel}</p>
            {faq.topics.map((item) => {
              const selected = topic === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={selected ? 'is-active' : undefined}
                  onClick={() => setTopic(item.id)}
                >
                  <Icon name={item.icon} size={18} />
                  <span>{item.label}</span>
                  <span className="faq__count">{topicCount(item.id)}</span>
                </button>
              )
            })}
          </div>
          <div className="faq__list" key={topic} role="tabpanel">
            {items.map((item, index) => (
              <FaqItem
                key={`${topic}-${item.question}`}
                item={item}
                topic={topic}
                startOpen={index === 0}
                onOpenEquipment={
                  item.question === 'Do I need to bring my own equipment?'
                    ? () => setIsEquipmentOpen(true)
                    : undefined
                }
              />
            ))}
          </div>
        </div>
        <p className="faq__contact">
          <strong>{faq.contact.lead}</strong> {faq.contact.body}{' '}
          <a href={`mailto:${faq.contact.email}`}>{faq.contact.email}</a>
        </p>
        <p className="faq__disclaimer">{faq.disclaimer}</p>
      </div>
      {isEquipmentOpen ? <EquipmentModal onClose={() => setIsEquipmentOpen(false)} /> : null}
    </section>
  )
}
