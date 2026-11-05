import { defineRouting } from 'next-intl/routing'

export const LOCALE_COOKIE_NAME = 'NEXT_LOCALE'

export const locales = ['en', 'fa'] as const

export type Locale = (typeof locales)[number]

export const localeDirections = {
  en: 'ltr',
  fa: 'rtl',
} satisfies Record<Locale, 'ltr' | 'rtl'>

export const routing = defineRouting({
  locales,
  defaultLocale: 'fa',
  localePrefix: 'as-needed',
  localeCookie: {
    name: LOCALE_COOKIE_NAME,
  },
})
