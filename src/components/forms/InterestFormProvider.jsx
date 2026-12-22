import { useMemo, useState } from 'react'
import { InterestFormContext } from './interestFormContext.js'

export function InterestFormProvider({ children }) {
  const [session, setSession] = useState(0)
  const value = useMemo(
    () => ({
      isOpen: session > 0,
      session,
      openForm: () => setSession((current) => current + 1),
      closeForm: () => setSession(0),
    }),
    [session],
  )

  return <InterestFormContext.Provider value={value}>{children}</InterestFormContext.Provider>
}
