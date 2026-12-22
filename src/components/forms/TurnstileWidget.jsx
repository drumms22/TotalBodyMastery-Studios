import { useEffect, useRef } from 'react'

const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
const SITE_KEY = '0x4AAAAAAG50pdND5m6IxrpN'
const ACTION = 'interest_form'

function loadTurnstile() {
  if (window.turnstile) {
    return Promise.resolve(window.turnstile)
  }

  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${TURNSTILE_SCRIPT}"]`)
    const script = existing || document.createElement('script')

    function handleLoad() {
      if (window.turnstile) {
        resolve(window.turnstile)
      } else {
        reject(new Error('Turnstile failed to load.'))
      }
    }

    function handleError() {
      reject(new Error('Turnstile failed to load.'))
    }

    script.addEventListener('load', handleLoad)
    script.addEventListener('error', handleError)

    if (!existing) {
      script.src = TURNSTILE_SCRIPT
      script.defer = true
      document.head.appendChild(script)
    }
  })
}

export default function TurnstileWidget({ onToken, onExpire, onError, resetKey }) {
  const containerRef = useRef(null)
  const widgetIdRef = useRef(null)
  const callbacksRef = useRef({ onToken, onExpire, onError })

  useEffect(() => {
    callbacksRef.current = { onToken, onExpire, onError }
  }, [onToken, onExpire, onError])

  useEffect(() => {
    let cancelled = false

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !containerRef.current) {
          return
        }

        widgetIdRef.current = turnstile.render(containerRef.current, {
          sitekey: SITE_KEY,
          action: ACTION,
          theme: 'dark',
          size: 'flexible',
          callback: (token) => {
            callbacksRef.current.onToken(token)
          },
          'expired-callback': () => {
            callbacksRef.current.onExpire()
            if (widgetIdRef.current != null) {
              turnstile.reset(widgetIdRef.current)
            }
          },
          'timeout-callback': () => {
            callbacksRef.current.onExpire()
            if (widgetIdRef.current != null) {
              turnstile.reset(widgetIdRef.current)
            }
          },
          'error-callback': () => {
            callbacksRef.current.onError()
            return true
          },
        })
      })
      .catch(() => {
        if (!cancelled) {
          callbacksRef.current.onError()
        }
      })

    return () => {
      cancelled = true
      if (widgetIdRef.current != null && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current)
        widgetIdRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!resetKey || widgetIdRef.current == null || !window.turnstile) {
      return
    }

    window.turnstile.reset(widgetIdRef.current)
  }, [resetKey])

  return <div className="interest-form__turnstile" ref={containerRef} />
}
