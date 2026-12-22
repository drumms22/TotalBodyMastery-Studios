import ArrowRight from 'lucide-react/icons/arrow-right'
import { hero, site } from '../content/site.js'
import { useInterestForm } from '../components/forms/useInterestForm.js'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'

export default function HeroSection() {
  const { openForm } = useInterestForm()

  return (
    <section className="hero section">
      <div className="container">
        <div className="hero__panel">
          <div className="hero__grid">
            <img
              className="hero__logo"
              src={site.logoSrc}
              alt="Total Body Mastery shield"
              width="800"
              height="564"
            />
            <div className="hero__copy">
              <p className="hero__eyebrow">
                <span className="hero__eyebrow-lead">TBM</span> Studios
              </p>
              <p className="hero__kicker">
                {hero.kickerLines[0]}
                <br />
                {hero.kickerLines[1]}
              </p>
              <h1>
                <span className="hero__title-pair">
                  {hero.titleStacks.map((lines) => (
                    <span key={lines[1]}>
                      {lines[0]}
                      <br />
                      {lines[1]}
                    </span>
                  ))}
                </span>
                <em>
                  {hero.titleAccent}
                  <img src={hero.streakSrc} alt="" />
                </em>
              </h1>
              <p className="hero__body">{hero.body}</p>
              <div className="hero__actions">
                <Button type="button" onClick={openForm}>
                  {site.partnerCta} <ArrowRight aria-hidden="true" size={18} />
                </Button>
                <Button href={hero.secondaryHref} variant="secondary">
                  {hero.secondaryCta}
                </Button>
                <Button href={hero.faqHref} variant="secondary">
                  {hero.faqCta}
                </Button>
              </div>
            </div>
          </div>
          <ul className="hero__points">
            {hero.points.map((point) => (
              <li key={point.title}>
                <Icon name={point.icon} />
                <span>{point.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
