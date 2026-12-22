import { pricing } from '../content/site.js'
import Icon from '../components/ui/Icon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'

export default function PricingSection() {
  return (
    <section className="section pricing" id={pricing.id}>
      <div className="container">
        <SectionHeading parts={pricing.heading} />
        <div className="pricing__layout">
          <ul className="pricing__reservations">
            {pricing.reservations.map((item) => (
              <li key={item.title}>
                <div className="pricing__reservation-head">
                  <Icon name={item.icon} size={34} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </div>
                <p className="pricing__price">
                  {item.price} <span>{item.unit}</span>
                </p>
              </li>
            ))}
          </ul>
          <div className="pricing__packages">
            <h3>{pricing.packagesTitle}</h3>
            <ul>
              {pricing.packages.map((item) => (
                <li key={item.label} className={item.badge ? 'is-best' : undefined}>
                  {item.badge ? <span className="pricing__badge">{item.badge}</span> : null}
                  <p>{item.label}</p>
                  <p className="pricing__amount">{item.price}</p>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="pricing__disclaimer">{pricing.disclaimer}</p>
      </div>
    </section>
  )
}
