import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import X from 'lucide-react/icons/x'
import { faq } from '../../content/site.js'
import Icon from '../ui/Icon.jsx'
import './EquipmentModal.css'

export default function EquipmentModal({ onClose }) {
  const { equipment } = faq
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
    <div className="equipment-backdrop" onClick={onClose}>
      <div
        className="equipment"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="equipment__close" onClick={onClose}>
          <X aria-hidden="true" size={20} />
          <span className="visually-hidden">Close</span>
        </button>

        <h2 id={titleId} ref={headingRef} tabIndex={-1} className="equipment__title">
          {equipment.title}
        </h2>
        <p className="equipment__intro">{equipment.intro}</p>

        <ul className="equipment__groups">
          {equipment.groups.map((group) => (
            <li key={group.title}>
              <Icon name={group.icon} size={22} />
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>,
    document.body,
  )
}
