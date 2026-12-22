import Menu from 'lucide-react/icons/menu'
import X from 'lucide-react/icons/x'
import { useEffect, useState } from 'react'
import { navigation, site } from '../../content/site.js'
import { useInterestForm } from '../forms/useInterestForm.js'
import Button from '../ui/Button.jsx'

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { openForm } = useInterestForm()

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  function handleOpenForm() {
    setIsMenuOpen(false)
    openForm()
  }

  return (
    <header className="site-header" id="top">
      <div className="container site-header__bar">
        <a className="brand" href="#top">
          <img src={site.markSrc} alt="" width="92" height="61" />
          <span>
            <span className="brand__name">
              <span className="brand__mark">TBM</span> Studios
            </span>
            <span className="brand__tag">{site.tagline}</span>
          </span>
        </a>
        <button
          type="button"
          className="site-header__menu"
          aria-expanded={isMenuOpen}
          aria-controls="site-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="visually-hidden">{isMenuOpen ? 'Close menu' : 'Open menu'}</span>
        </button>
        <div className={isMenuOpen ? 'site-header__panel is-open' : 'site-header__panel'}>
          <nav id="site-navigation" className="site-nav" aria-label="Primary">
            <ul className="site-nav__list">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setIsMenuOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <Button type="button" className="button--compact" onClick={handleOpenForm}>
            {site.partnerCta}
          </Button>
        </div>
      </div>
    </header>
  )
}
