import InterestForm from './components/forms/InterestForm.jsx'
import { InterestFormProvider } from './components/forms/InterestFormProvider.jsx'
import SiteHeader from './components/layout/SiteHeader.jsx'
import SkipLink from './components/layout/SkipLink.jsx'
import HomePage from './pages/HomePage.jsx'

export default function App() {
  return (
    <InterestFormProvider>
      <SkipLink />
      <SiteHeader />
      <HomePage />
      <InterestForm />
    </InterestFormProvider>
  )
}
