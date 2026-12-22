import { useEffect, useId, useRef, useState } from 'react'
import ArrowRight from 'lucide-react/icons/arrow-right'
import Info from 'lucide-react/icons/info'
import X from 'lucide-react/icons/x'
import { faq, interestForm, site } from '../../content/site.js'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import { submitInterest } from './submitInterest.js'
import TurnstileWidget from './TurnstileWidget.jsx'
import { useInterestForm } from './useInterestForm.js'
import './InterestForm.css'

const OTHER = 'Other'

const FIELD_LIMITS = {
  preferredName: 100,
  email: 254,
  professionOther: 150,
  sessionTypesOther: 250,
  equipmentOther: 500,
  notes: 2000,
}

const initialValues = {
  preferredName: '',
  email: '',
  profession: '',
  professionOther: '',
  businessStatus: '',
  sessionTypes: [],
  sessionTypesOther: '',
  weeklyHours: '',
  reservationInterest: '',
  accessTimes: [],
  location: '',
  equipment: [],
  equipmentOther: '',
  startTiming: '',
  notes: '',
  wantsUpdates: false,
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function limitMessage(label, max) {
  return `${label} must be ${max.toLocaleString('en-US')} characters or fewer.`
}

export default function InterestForm() {
  const { isOpen, session } = useInterestForm()

  if (!isOpen) {
    return null
  }

  return <InterestDialog key={session} />
}

function InterestDialog() {
  const { closeForm } = useInterestForm()
  const titleId = useId()
  const headingRef = useRef(null)
  const [step, setStep] = useState(0)
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isDuplicate, setIsDuplicate] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileMessage, setTurnstileMessage] = useState('')
  const [turnstileResetKey, setTurnstileResetKey] = useState(0)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        closeForm()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus()
      }
    }
  }, [closeForm])

  useEffect(() => {
    headingRef.current?.focus()
  }, [step, isSubmitted, isDuplicate])

  function clearFieldError(name) {
    setErrors((current) => ({ ...current, [name]: undefined }))
    setSubmitError('')
  }

  function updateField(event) {
    const { name, value } = event.target
    const limit = FIELD_LIMITS[name]
    const nextValue = limit ? value.slice(0, limit) : value
    setValues((current) => ({ ...current, [name]: nextValue }))
    clearFieldError(name)
  }

  function toggleOption(name, option) {
    setValues((current) => {
      const selected = current[name]
      const next = selected.includes(option)
        ? selected.filter((item) => item !== option)
        : [...selected, option]
      return { ...current, [name]: next }
    })
    clearFieldError(name)
    clearFieldError(`${name}Other`)
  }

  function updateUpdates(event) {
    setValues((current) => ({ ...current, wantsUpdates: event.target.checked }))
  }

  function validateStep() {
    const nextErrors = {}

    if (step === 0) {
      if (!values.preferredName.trim()) {
        nextErrors.preferredName = 'Enter your preferred name.'
      } else if (values.preferredName.trim().length > FIELD_LIMITS.preferredName) {
        nextErrors.preferredName = limitMessage('Preferred name', FIELD_LIMITS.preferredName)
      }
      if (!values.email.trim()) {
        nextErrors.email = 'Enter your email address.'
      } else if (values.email.trim().length > FIELD_LIMITS.email) {
        nextErrors.email = limitMessage('Email', FIELD_LIMITS.email)
      } else if (!emailPattern.test(values.email.trim())) {
        nextErrors.email = 'Enter a valid email address.'
      }
      if (!values.profession) {
        nextErrors.profession = 'Select your profession.'
      } else if (values.profession === OTHER && !values.professionOther.trim()) {
        nextErrors.professionOther = 'Tell us your profession.'
      } else if (
        values.profession === OTHER &&
        values.professionOther.trim().length > FIELD_LIMITS.professionOther
      ) {
        nextErrors.professionOther = limitMessage('Profession', FIELD_LIMITS.professionOther)
      }
    }

    if (step === 1) {
      if (!values.businessStatus) {
        nextErrors.businessStatus = 'Select the option that best describes your business.'
      }
      if (values.sessionTypes.length === 0) {
        nextErrors.sessionTypes = 'Select at least one session type.'
      } else if (values.sessionTypes.includes(OTHER) && !values.sessionTypesOther.trim()) {
        nextErrors.sessionTypesOther = 'Tell us the other session type.'
      } else if (
        values.sessionTypes.includes(OTHER) &&
        values.sessionTypesOther.trim().length > FIELD_LIMITS.sessionTypesOther
      ) {
        nextErrors.sessionTypesOther = limitMessage(
          'Other session type',
          FIELD_LIMITS.sessionTypesOther,
        )
      }
    }

    if (step === 2) {
      if (!values.weeklyHours) {
        nextErrors.weeklyHours = 'Select how many hours you anticipate reserving.'
      }
      if (!values.reservationInterest) {
        nextErrors.reservationInterest = 'Select a reservation option.'
      }
      if (!values.startTiming) {
        nextErrors.startTiming = 'Select when you would anticipate beginning.'
      }
    }

    if (step === 3) {
      if (!values.location) {
        nextErrors.location = 'Select a location.'
      }
      if (values.equipment.includes(OTHER) && !values.equipmentOther.trim()) {
        nextErrors.equipmentOther = 'Tell us the other equipment or amenity.'
      } else if (
        values.equipment.includes(OTHER) &&
        values.equipmentOther.trim().length > FIELD_LIMITS.equipmentOther
      ) {
        nextErrors.equipmentOther = limitMessage(
          'Other equipment or amenity',
          FIELD_LIMITS.equipmentOther,
        )
      }
      if (values.notes.trim().length > FIELD_LIMITS.notes) {
        nextErrors.notes = limitMessage('Notes', FIELD_LIMITS.notes)
      }
    }

    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      requestAnimationFrame(() => focusField(firstInvalid))
    }
    return !firstInvalid
  }

  function goBack() {
    setErrors({})
    setSubmitError('')
    setTurnstileToken('')
    setTurnstileMessage('')
    setStep((current) => current - 1)
  }

  function resetTurnstile() {
    setTurnstileToken('')
    setTurnstileResetKey((current) => current + 1)
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting || !validateStep()) {
      return
    }

    if (step < interestForm.steps.length - 1) {
      setErrors({})
      setStep((current) => current + 1)
      return
    }

    if (!turnstileToken) {
      setTurnstileMessage(interestForm.turnstileRequired)
      return
    }

    setIsSubmitting(true)
    setSubmitError('')
    setTurnstileMessage('')

    let submitted = false

    try {
      await submitInterest(values, turnstileToken)
      submitted = true
      setIsSubmitted(true)
    } catch (error) {
      if (error?.code === 'DUPLICATE_SUBMISSION') {
        setIsDuplicate(true)
        return
      }
      setSubmitError(interestForm.submitError)
    } finally {
      setIsSubmitting(false)
      if (!submitted) {
        resetTurnstile()
      }
    }
  }

  const currentStep = interestForm.steps[step]
  const isLastStep = step === interestForm.steps.length - 1
  const isComplete = isSubmitted || isDuplicate

  return (
    <div className="modal-backdrop">
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <button type="button" className="modal__close" onClick={closeForm}>
          <X aria-hidden="true" size={20} />
          <span className="visually-hidden">Close</span>
        </button>

        <div className="modal__brand">
          <img src={site.markSrc} alt="" width="108" height="72" />
          <div>
            <p className="modal__wordmark">
              <span>TBM</span> Studios
            </p>
            <p className="modal__tagline">{site.tagline}</p>
          </div>
        </div>

        <h2 id={titleId} ref={headingRef} tabIndex={-1} className="modal__title">
          {isSubmitted
            ? interestForm.thanksTitle
            : isDuplicate
              ? interestForm.duplicateTitle
              : interestForm.title}
        </h2>

        {isComplete ? (
          <div className="modal__thanks">
            {isDuplicate ? (
              <>
                <p className="modal__thanks-icon">
                  <Info aria-hidden="true" size={22} />
                </p>
                <p>{interestForm.duplicateBody}</p>
                <p>
                  {interestForm.duplicateContact}{' '}
                  <a href={`mailto:${faq.contact.email}`}>{faq.contact.email}</a>.
                </p>
                <p>{interestForm.duplicateThanks}</p>
              </>
            ) : (
              interestForm.thanksBody.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
            )}
            <Button type="button" onClick={closeForm}>
              {interestForm.thanksCta}
            </Button>
          </div>
        ) : (
          <>
            <p className="modal__intro">{interestForm.intro}</p>
            <ol className="stepper" aria-label="Form progress">
              {interestForm.steps.map((item, index) => {
                const state = index < step ? 'is-complete' : index === step ? 'is-current' : ''
                return (
                  <li
                    key={item.id}
                    className={state || undefined}
                    aria-current={index === step ? 'step' : undefined}
                  >
                    <span>{index + 1}</span>
                    <span className="stepper__label">{item.label}</span>
                  </li>
                )
              })}
            </ol>

            <form
              className={isSubmitting ? 'interest-form is-submitting' : 'interest-form'}
              onSubmit={handleSubmit}
              noValidate
              aria-busy={isSubmitting}
            >
              <div className="interest-form__panel">
                <div className="interest-form__heading">
                  <Icon name={currentStep.icon} size={22} />
                  <h3>{currentStep.heading}</h3>
                </div>
                <p>{currentStep.lede}</p>

                {step === 0 ? (
                  <div className="interest-form__grid">
                    <Field
                      label="Preferred Name"
                      name="preferredName"
                      value={values.preferredName}
                      error={errors.preferredName}
                      autoComplete="nickname"
                      placeholder="What should we call you?"
                      maxLength={FIELD_LIMITS.preferredName}
                      required
                      onChange={updateField}
                    />
                    <Field
                      label="Email Address"
                      name="email"
                      type="email"
                      value={values.email}
                      error={errors.email}
                      autoComplete="email"
                      placeholder="you@example.com"
                      maxLength={FIELD_LIMITS.email}
                      required
                      onChange={updateField}
                    />
                    <SelectField
                      label="Profession / Practice Type"
                      name="profession"
                      value={values.profession}
                      error={errors.profession}
                      placeholder="Select your profession"
                      options={interestForm.professions}
                      className="interest-form__wide"
                      required
                      onChange={updateField}
                    />
                    {values.profession === OTHER ? (
                      <Field
                        label={interestForm.questions.professionOther}
                        name="professionOther"
                        value={values.professionOther}
                        error={errors.professionOther}
                        placeholder="Tell us your profession"
                        className="interest-form__wide"
                        maxLength={FIELD_LIMITS.professionOther}
                        required
                        onChange={updateField}
                      />
                    ) : null}
                  </div>
                ) : null}

                {step === 1 ? (
                  <div className="interest-form__stack">
                    <ChoiceGroup
                      legend={interestForm.questions.businessStatus}
                      name="businessStatus"
                      options={interestForm.businessStatuses}
                      value={values.businessStatus}
                      error={errors.businessStatus}
                      required
                      onChange={updateField}
                    />
                    <ChoiceGroup
                      legend={interestForm.questions.sessionTypes}
                      name="sessionTypes"
                      type="checkbox"
                      options={interestForm.sessionTypes}
                      value={values.sessionTypes}
                      error={errors.sessionTypes}
                      required
                      onToggle={toggleOption}
                    />
                    {values.sessionTypes.includes(OTHER) ? (
                      <Field
                        label={interestForm.questions.sessionTypesOther}
                        name="sessionTypesOther"
                        value={values.sessionTypesOther}
                        error={errors.sessionTypesOther}
                        placeholder="Describe the other session type"
                        maxLength={FIELD_LIMITS.sessionTypesOther}
                        required
                        onChange={updateField}
                      />
                    ) : null}
                  </div>
                ) : null}

                {step === 2 ? (
                  <div className="interest-form__stack">
                    <ChoiceGroup
                      legend={interestForm.questions.weeklyHours}
                      name="weeklyHours"
                      options={interestForm.weeklyHours}
                      value={values.weeklyHours}
                      error={errors.weeklyHours}
                      required
                      onChange={updateField}
                    />
                    <ChoiceGroup
                      legend={interestForm.questions.reservationInterest}
                      name="reservationInterest"
                      options={interestForm.reservationOptions}
                      value={values.reservationInterest}
                      error={errors.reservationInterest}
                      required
                      onChange={updateField}
                    />
                    <ChoiceGroup
                      legend={interestForm.questions.accessTimes}
                      name="accessTimes"
                      type="checkbox"
                      options={interestForm.accessTimes}
                      value={values.accessTimes}
                      onToggle={toggleOption}
                    />
                    <ChoiceGroup
                      legend={interestForm.questions.startTiming}
                      name="startTiming"
                      options={interestForm.startTiming}
                      value={values.startTiming}
                      error={errors.startTiming}
                      required
                      onChange={updateField}
                    />
                  </div>
                ) : null}

                {step === 3 ? (
                  <div className="interest-form__stack">
                    <ChoiceGroup
                      legend={interestForm.questions.location}
                      name="location"
                      options={interestForm.locations}
                      value={values.location}
                      error={errors.location}
                      required
                      onChange={updateField}
                    />
                    <ChoiceGroup
                      legend={interestForm.questions.equipment}
                      name="equipment"
                      type="checkbox"
                      options={interestForm.equipment}
                      value={values.equipment}
                      onToggle={toggleOption}
                    />
                    {values.equipment.includes(OTHER) ? (
                      <Field
                        label={interestForm.questions.equipmentOther}
                        name="equipmentOther"
                        value={values.equipmentOther}
                        error={errors.equipmentOther}
                        placeholder="Describe the other equipment or amenity"
                        maxLength={FIELD_LIMITS.equipmentOther}
                        required
                        onChange={updateField}
                      />
                    ) : null}
                    <Field
                      label={interestForm.questions.notes}
                      name="notes"
                      value={values.notes}
                      error={errors.notes}
                      placeholder="Equipment requests, questions, suggestions or specific business needs..."
                      maxLength={FIELD_LIMITS.notes}
                      rows={4}
                      onChange={updateField}
                    />
                    <label className="choice__option">
                      <input
                        type="checkbox"
                        name="wantsUpdates"
                        checked={values.wantsUpdates}
                        onChange={updateUpdates}
                      />
                      <span>{interestForm.updatesLabel}</span>
                    </label>
                    <p className="interest-form__disclaimer">{interestForm.disclaimer}</p>
                    <TurnstileWidget
                      resetKey={turnstileResetKey}
                      onToken={(token) => {
                        setTurnstileToken(token)
                        setTurnstileMessage('')
                      }}
                      onExpire={() => {
                        setTurnstileToken('')
                        setTurnstileMessage(interestForm.turnstileExpired)
                      }}
                      onError={() => {
                        setTurnstileToken('')
                        setTurnstileMessage(interestForm.turnstileError)
                      }}
                    />
                    {turnstileMessage ? (
                      <p className="interest-form__turnstile-message" role="alert">
                        {turnstileMessage}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>

              {submitError ? (
                <p className="interest-form__submit-error" role="alert">
                  {submitError}
                </p>
              ) : null}

              <div className="interest-form__footer">
                <p>
                  <span aria-hidden="true">*</span> Required
                </p>
                <div className="interest-form__actions">
                  {isLastStep ? (
                    <p className="interest-form__reassurance">{interestForm.reassurance}</p>
                  ) : null}
                  {step > 0 ? (
                    <Button type="button" variant="ghost" onClick={goBack} disabled={isSubmitting}>
                      Back
                    </Button>
                  ) : null}
                  <Button type="submit" disabled={isSubmitting || (isLastStep && !turnstileToken)}>
                    {isLastStep
                      ? isSubmitting
                        ? interestForm.submittingLabel
                        : interestForm.submitLabel
                      : 'Continue'}
                    {isSubmitting ? null : <ArrowRight aria-hidden="true" size={18} />}
                  </Button>
                </div>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

function focusField(name) {
  const field = document.getElementById(`field-${name}`)
  const target = field?.matches('input, select, textarea') ? field : field?.querySelector('input, select, textarea')
  target?.focus()
}

function RequiredMark() {
  return (
    <abbr className="field__required" title="required">
      *
    </abbr>
  )
}

function Field({ label, name, error, required = false, className = '', rows, ...props }) {
  const errorId = `field-${name}-error`
  const inputId = `field-${name}`
  const Control = rows ? 'textarea' : 'input'

  return (
    <label className={['field', className].filter(Boolean).join(' ')} htmlFor={inputId}>
      <span>
        {label}
        {required ? <RequiredMark /> : null}
      </span>
      <Control
        id={inputId}
        name={name}
        required={required}
        rows={rows}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error ? (
        <small id={errorId} className="field__error">
          {error}
        </small>
      ) : null}
    </label>
  )
}

function SelectField({
  label,
  name,
  value,
  error,
  placeholder,
  options,
  required = false,
  className = '',
  onChange,
}) {
  const errorId = `field-${name}-error`
  const inputId = `field-${name}`

  return (
    <label className={['field', className].filter(Boolean).join(' ')} htmlFor={inputId}>
      <span>
        {label}
        {required ? <RequiredMark /> : null}
      </span>
      <select
        id={inputId}
        name={name}
        value={value}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={onChange}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? (
        <small id={errorId} className="field__error">
          {error}
        </small>
      ) : null}
    </label>
  )
}

function ChoiceGroup({
  legend,
  name,
  type = 'radio',
  options,
  value,
  error,
  required = false,
  onChange,
  onToggle,
}) {
  const errorId = `field-${name}-error`
  const isSelected = (option) => (type === 'checkbox' ? value.includes(option) : value === option)

  return (
    <fieldset
      id={`field-${name}`}
      className="choice"
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={error ? errorId : undefined}
      aria-required={required || undefined}
    >
      <legend>
        <span className="choice__legend">
          <span>
            {legend}
            {required ? <RequiredMark /> : null}
          </span>
          {type === 'checkbox' ? <span className="choice__hint">(select multiple)</span> : null}
        </span>
      </legend>
      <div className="choice__options">
        {options.map((option) => (
          <label key={option} className="choice__option">
            <input
              type={type}
              name={name}
              value={option}
              checked={isSelected(option)}
              onChange={type === 'checkbox' ? () => onToggle(name, option) : onChange}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
      {error ? (
        <small id={errorId} className="field__error">
          {error}
        </small>
      ) : null}
    </fieldset>
  )
}
