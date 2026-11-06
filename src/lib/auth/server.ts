import 'server-only'
import { i18n, locales as authLocales, type TranslationDictionary } from '@better-auth/i18n'
import { passkey } from '@better-auth/passkey'
import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import { nextCookies } from 'better-auth/next-js'
import { haveIBeenPwned, lastLoginMethod } from 'better-auth/plugins'

import { siteConfig } from '@/config/site'
import { LOCALE_COOKIE_NAME, routing, type Locale } from '@/i18n/routing'
import { prisma } from '@/lib/db/client'
import { serverEnv } from '@/lib/env/server'

const authUrl = new URL(serverEnv.BETTER_AUTH_URL)

const authTranslations = {
  en: authLocales.en,
  fa: authLocales.fa,
} satisfies Record<Locale, TranslationDictionary>

export const auth = betterAuth({
  appName: siteConfig.name,
  baseURL: serverEnv.BETTER_AUTH_URL,
  secret: serverEnv.BETTER_AUTH_SECRET,

  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
  },

  socialProviders: {
    google: {
      clientId: serverEnv.GOOGLE_CLIENT_ID,
      clientSecret: serverEnv.GOOGLE_CLIENT_SECRET,
    },
    github: {
      clientId: serverEnv.GITHUB_CLIENT_ID,
      clientSecret: serverEnv.GITHUB_CLIENT_SECRET,
    },
  },

  advanced: {
    database: {
      joins: true,
    },
  },

  plugins: [
    lastLoginMethod(),

    haveIBeenPwned({
      enabled: process.env.NODE_ENV === 'production',
    }),

    passkey({
      rpID: authUrl.hostname,
      rpName: siteConfig.name,
      origin: authUrl.origin,
    }),

    i18n({
      translations: authTranslations,
      defaultLocale: routing.defaultLocale,
      detection: ['cookie', 'header'],
      localeCookie: LOCALE_COOKIE_NAME,
    }),

    nextCookies(),
  ],
})

export type Session = typeof auth.$Infer.Session
export type User = Session['user']
export type OAuthProvider = keyof typeof auth.options.socialProviders
export type AuthMethod = 'email' | 'passkey' | OAuthProvider
