import { useContext } from 'react'
import { InterestFormContext } from './interestFormContext.js'

export function useInterestForm() {
  const context = useContext(InterestFormContext)

  if (!context) {
    throw new Error('useInterestForm must be used within InterestFormProvider')
  }

  return context
}
