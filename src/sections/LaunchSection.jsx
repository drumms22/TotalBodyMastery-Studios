import { launch } from '../content/site.js'
import Icon from '../components/ui/Icon.jsx'

export default function LaunchSection() {
  return (
    <section className="launch" aria-label="Launch details">
      <div className="container launch__grid">
        <article>
          <Icon name="calendar" size={34} />
          <div>
            <p>{launch.targetLabel}</p>
            <h2>{launch.targetValue}</h2>
            <p>{launch.targetBody}</p>
          </div>
        </article>
        <article>
          <Icon name="pin" size={34} />
          <div>
            <p>{launch.locationLabel}</p>
            <h2>{launch.locationValue}</h2>
            <p>{launch.locationBody}</p>
          </div>
        </article>
      </div>
    </section>
  )
}
