import type { Locale } from '@/i18n/routing'

export function createDateFormatter(locale: Locale, options: Intl.DateTimeFormatOptions = {}) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    ...options,
  })
}
