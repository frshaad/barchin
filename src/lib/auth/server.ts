import 'server-only'
import { betterAuth } from 'better-auth'
import { nextCookies } from 'better-auth/next-js'

import { prisma } from '@/lib/db/client'

import type { socialProviders } from './config'

import { createAuthOptions } from './config'

const authOptions = createAuthOptions(prisma)

export const auth = betterAuth({
  ...authOptions,
  plugins: [...(authOptions.plugins ?? []), nextCookies()],
})

export type Session = typeof auth.$Infer.Session
export type User = Session['user']
export type OAuthProvider = keyof typeof socialProviders
export type AuthMethod = 'email' | 'passkey' | OAuthProvider
export type Passkey = Awaited<ReturnType<typeof auth.api.listPasskeys>>[number]
