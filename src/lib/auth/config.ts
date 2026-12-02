import type { BetterAuthOptions } from 'better-auth'

import { i18n, locales as authLocales, type TranslationDictionary } from '@better-auth/i18n'
import { getAuthenticatorName, passkey } from '@better-auth/passkey'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import { haveIBeenPwned, lastLoginMethod } from 'better-auth/plugins'

import type { PrismaClient } from '@/generated/prisma/client'

import { siteConfig } from '@/config/site'
import { LOCALE_COOKIE_NAME, routing, type Locale } from '@/i18n/routing'
import { serverEnv } from '@/lib/env/server'

const authUrl = new URL(serverEnv.BETTER_AUTH_URL)

const authTranslations = {
  en: authLocales.en,
  fa: authLocales.fa,
} satisfies Record<Locale, TranslationDictionary>

export const socialProviders = {
  google: {
    clientId: serverEnv.GOOGLE_CLIENT_ID,
    clientSecret: serverEnv.GOOGLE_CLIENT_SECRET,
  },
  github: {
    clientId: serverEnv.GITHUB_CLIENT_ID,
    clientSecret: serverEnv.GITHUB_CLIENT_SECRET,
  },
} as const satisfies BetterAuthOptions['socialProviders']

export function createAuthOptions(prisma: PrismaClient) {
  return {
    appName: siteConfig.name,
    baseURL: serverEnv.BETTER_AUTH_URL,
    secret: serverEnv.BETTER_AUTH_SECRET,

    database: prismaAdapter(prisma, {
      provider: 'postgresql',
    }),

    session: {
      freshAge: 0,
    },

    emailAndPassword: {
      enabled: true,
      autoSignIn: true,
      minPasswordLength: 8,
      maxPasswordLength: 128,
    },

    socialProviders,

    advanced: {
      database: {
        joins: true,
      },
    },

    user: {
      additionalFields: {
        role: {
          type: ['user', 'admin'] as const,
          required: true,
          defaultValue: 'user',
          input: false,
        },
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
        registration: {
          afterVerification: async ({ verification }) => ({
            name: getAuthenticatorName(verification.registrationInfo?.aaguid),
          }),
        },
      }),

      i18n({
        translations: authTranslations,
        defaultLocale: routing.defaultLocale,
        detection: ['cookie', 'header'],
        localeCookie: LOCALE_COOKIE_NAME,
      }),
    ],
  } satisfies BetterAuthOptions
}
