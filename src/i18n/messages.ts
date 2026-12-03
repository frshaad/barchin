import type faMessages from '@/../messages/fa.json'
import type { Locale } from '@/i18n/routing'

export type Messages = typeof faMessages

const messageLoaders = {
  en: async () => (await import('@/../messages/en.json')).default,
  fa: async () => (await import('@/../messages/fa.json')).default,
} satisfies Record<Locale, () => Promise<Messages>>

export function getMessagesForLocale(locale: Locale): Promise<Messages> {
  return messageLoaders[locale]()
}
