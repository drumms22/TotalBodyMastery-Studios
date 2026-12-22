import ArrowRight from 'lucide-react/icons/arrow-right'
import { finalCta, site } from '../content/site.js'
import { useInterestForm } from '../components/forms/useInterestForm.js'
import Button from '../components/ui/Button.jsx'

export default function FinalCtaSection() {
  const { openForm } = useInterestForm()

  return (
    <section className="section final-cta">
      <div className="final-cta__panel">
        <h2>{finalCta.title}</h2>
        <p>{finalCta.body}</p>
        <Button type="button" onClick={openForm}>
          {site.interestCta} <ArrowRight aria-hidden="true" size={18} />
        </Button>
        <p className="final-cta__note">{finalCta.note}</p>
      </div>
    </section>
  )
}
