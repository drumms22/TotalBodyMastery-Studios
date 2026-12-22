const OTHER = 'Other'
const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbx4iI4EoEWyzWM9nGz5n4tpUzOyYv5y62CjWImAW_nNovmZ6FPq0sNSL0UlOb7SFdgu/exec'

function clean(value) {
  return value.trim()
}

export function buildInterestSubmission(values, turnstileToken) {
  return {
    preferredName: clean(values.preferredName),
    email: clean(values.email),
    profession: values.profession,
    professionOther: values.profession === OTHER ? clean(values.professionOther) : '',
    businessStatus: values.businessStatus,
    sessionTypes: [...values.sessionTypes],
    sessionTypesOther: values.sessionTypes.includes(OTHER) ? clean(values.sessionTypesOther) : '',
    weeklyHours: values.weeklyHours,
    reservationInterest: values.reservationInterest,
    accessTimes: [...values.accessTimes],
    startTiming: values.startTiming,
    location: values.location,
    equipment: [...values.equipment],
    equipmentOther: values.equipment.includes(OTHER) ? clean(values.equipmentOther) : '',
    notes: clean(values.notes),
    wantsUpdates: values.wantsUpdates,
    turnstileToken,
  }
}

export async function submitInterest(values, turnstileToken) {
  if (!turnstileToken) {
    throw new Error('Missing Turnstile token.')
  }

  const payload = buildInterestSubmission(values, turnstileToken)
  const response = await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(payload),
  })

  let result = null

  try {
    result = await response.json()
  } catch {
    throw new Error('Submission failed.')
  }

  if (result?.code === 'DUPLICATE_SUBMISSION') {
    const error = new Error(result.message || 'Duplicate submission.')
    error.code = 'DUPLICATE_SUBMISSION'
    throw error
  }

  if (!response.ok || result?.success !== true) {
    throw new Error(result?.message || 'Submission failed.')
  }

  return result
}
