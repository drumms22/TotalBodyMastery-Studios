import { site } from '../../content/site.js'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>{site.name}</p>
      </div>
    </footer>
  )
}
