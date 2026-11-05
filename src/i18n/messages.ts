import type enMessages from '@/../messages/fa.json'
import type { Locale } from '@/i18n/routing'

export type Messages = typeof enMessages

const messageLoaders = {
  en: () => import('@/../messages/en.json').then(({ default: messages }) => messages),
  fa: () => import('@/../messages/fa.json').then(({ default: messages }) => messages),
} satisfies Record<Locale, () => Promise<Messages>>

export function getMessagesForLocale(locale: Locale): Promise<Messages> {
  return messageLoaders[locale]()
}
