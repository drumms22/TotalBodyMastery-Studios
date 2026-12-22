import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import X from 'lucide-react/icons/x'
import { concept } from '../../content/site.js'
import Icon from '../ui/Icon.jsx'
import './ExperienceModal.css'

export default function ExperienceModal({ onClose }) {
  const { experience } = concept
  const titleId = useId()
  const headingRef = useRef(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    document.body.style.overflow = 'hidden'
    headingRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus()
      }
    }
  }, [onClose])

  return createPortal(
    <div className="experience-backdrop" onClick={onClose}>
      <div
        className="experience"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="experience__close" onClick={onClose}>
          <X aria-hidden="true" size={20} />
          <span className="visually-hidden">Close</span>
        </button>

        <h2 id={titleId} ref={headingRef} tabIndex={-1} className="experience__title">
          {experience.title}
          <span>{experience.titleAccent}</span>
        </h2>
        <p className="experience__subtitle">{experience.subtitle}</p>

        <ol className="experience__steps">
          {experience.steps.map((step, index) => (
            <li
              key={step.title}
              className={step.wide ? 'experience__step experience__step--wide' : 'experience__step'}
            >
              <Icon name={step.icon} size={22} />
              <div className="experience__copy">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
              <span className="experience__num">{String(index + 1).padStart(2, '0')}</span>
              {step.wide ? null : <span className="experience__rule" aria-hidden="true" />}
            </li>
          ))}
        </ol>

        <div className="experience__footer">
          <p className="experience__closing">
            {experience.closingLead}
            <em>{experience.closingAccent}</em>
          </p>
          <p className="experience__note">{experience.note}</p>
        </div>
      </div>
    </div>,
    document.body,
  )
}
