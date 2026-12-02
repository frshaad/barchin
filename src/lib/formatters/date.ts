import type { Locale } from '@/i18n/routing'

export function createDateFormatter(locale: Locale, options: Intl.DateTimeFormatOptions = {}) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    ...options,
  })
}

export function formatRelativeDate(date: Date | string, locale: Locale) {
  const seconds = (new Date(date).getTime() - Date.now()) / 1000

  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 60 * 60 * 24 * 365],
    ['month', 60 * 60 * 24 * 30],
    ['week', 60 * 60 * 24 * 7],
    ['day', 60 * 60 * 24],
    ['hour', 60 * 60],
    ['minute', 60],
    ['second', 1],
  ]

  const formatter = new Intl.RelativeTimeFormat(locale, {
    numeric: 'auto',
  })

  for (const [unit, threshold] of units) {
    if (Math.abs(seconds) >= threshold) {
      return formatter.format(Math.round(seconds / threshold), unit)
    }
  }

  return formatter.format(0, 'second')
}
