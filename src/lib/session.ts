import 'server-only'
import { getLocale } from 'next-intl/server'
import { headers } from 'next/headers'
import { cache } from 'react'

import { redirect } from '@/i18n/navigation'
import { auth, type Session } from '@/lib/auth/server'

type RequireSessionOptions = Readonly<{
  callbackURL?: string
}>

/**
 * Returns the current request's session, or null if unauthenticated.
 * Use in Server Components.
 */
export const getSession = cache(async (): Promise<Session | null> => {
  return auth.api.getSession({
    headers: await headers(),
  })
})

/**
 * Requires an authenticated session or redirects to the login page.
 * Use in Server Components.
 */
export async function requireSessionOrRedirect(
  options: RequireSessionOptions = {},
): Promise<Session> {
  const session = await getSession()

  if (session) {
    return session
  }

  const locale = await getLocale()

  return redirect({
    href: options.callbackURL
      ? {
          pathname: '/login',
          query: { callbackURL: options.callbackURL },
        }
      : '/login',
    locale,
  })
}

/**
 * Requires an admin session or redirects to the appropriate page.
 * Use in Admin Server Components and queries.
 */
export async function requireAdminOrRedirect(): Promise<Session> {
  const session = await getSession()

  if (!session) {
    return requireSessionOrRedirect({
      callbackURL: '/admin/business-requests',
    })
  }

  if (session.user.role !== 'admin') {
    const locale = await getLocale()

    return redirect({
      href: '/account/businesses',
      locale,
    })
  }

  return session
}
