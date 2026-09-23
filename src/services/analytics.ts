export const GTM_ID = 'GTM-PCZBLCG5'
export const GA_MEASUREMENT_ID = 'G-186MBEQ68E'
export const COOKIE_CONSENT_KEY = 'tec-cookie-consent'
export const OPEN_COOKIE_SETTINGS_EVENT = 'tec:open-cookie-settings'

export type CookieConsent = 'accepted' | 'rejected'

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[]
  }
}

export function getCookieConsent(): CookieConsent | null {
  try {
    const value = localStorage.getItem(COOKIE_CONSENT_KEY)
    return value === 'accepted' || value === 'rejected' ? value : null
  } catch {
    return null
  }
}

export function saveCookieConsent(value: CookieConsent) {
  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, value)
  } catch {
    // The choice still applies until the current page is closed.
  }
}

export function loadGoogleTagManager() {
  if (document.querySelector(`script[data-gtm-id="${GTM_ID}"]`)) return

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`
  script.dataset.gtmId = GTM_ID
  document.head.append(script)
}

export function clearAnalyticsCookies() {
  const cookieNames = document.cookie
    .split(';')
    .map((cookie) => cookie.trim().split('=')[0])
    .filter((name) => name === '_ga' || name?.startsWith('_ga_'))

  cookieNames.forEach((name) => {
    if (!name) return
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname}; SameSite=Lax`
  })
}

export function openCookieSettings() {
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT))
}
