import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import X from 'lucide-react/icons/x'
import { audience } from '../../content/site.js'
import Icon from '../ui/Icon.jsx'
import './AudienceModal.css'

function ProfessionGroup({ group, startOpen }) {
  const ref = useRef(null)

  useEffect(() => {
    if (startOpen && ref.current) {
      ref.current.open = true
    }
  }, [startOpen])

  return (
    <details ref={ref} name="who-for">
      <summary>
        <span className="who__label">
          <Icon name={group.icon} size={20} />
          {group.title}
        </span>
      </summary>
      <ul className="who__roles">
        {group.roles.map((role) => (
          <li key={role}>{role}</li>
        ))}
      </ul>
    </details>
  )
}

export default function AudienceModal({ onClose }) {
  const { detail } = audience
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
    <div className="who-backdrop" onClick={onClose}>
      <div
        className="who"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="who__close" onClick={onClose}>
          <X aria-hidden="true" size={20} />
          <span className="visually-hidden">Close</span>
        </button>

        <h2 id={titleId} ref={headingRef} tabIndex={-1} className="who__title">
          {detail.titleLead}
          <span>{detail.titleAccent}</span>
          {detail.titleEnd}
        </h2>
        <p className="who__intro">{detail.intro}</p>

        <div className="who__groups">
          {detail.groups.map((group, index) => (
            <ProfessionGroup key={group.title} group={group} startOpen={index === 0} />
          ))}
        </div>

        <div className="who__footnote">
          <p className="who__prompt">{detail.footnoteTitle}</p>
          <p>{detail.footnote}</p>
        </div>
      </div>
    </div>,
    document.body,
  )
}
