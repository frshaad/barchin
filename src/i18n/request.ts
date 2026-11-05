import { hasLocale } from 'next-intl'
import { getRequestConfig } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { locale } from 'next/root-params'

import { getMessagesForLocale } from './messages'
import { routing } from './routing'

export default getRequestConfig(async ({ locale: overrideLocale }) => {
  const requestedLocale: unknown = overrideLocale ?? (await locale())

  if (!hasLocale(routing.locales, requestedLocale)) {
    notFound()
  }

  return {
    locale: requestedLocale,
    messages: await getMessagesForLocale(requestedLocale),
  }
})
