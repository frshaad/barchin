'use client'

import { passkeyClient } from '@better-auth/passkey/client'
import { inferAdditionalFields, lastLoginMethodClient } from 'better-auth/client/plugins'
import { createAuthClient } from 'better-auth/react'

import type { auth } from './server'

export const authClient = createAuthClient({
  plugins: [lastLoginMethodClient(), passkeyClient(), inferAdditionalFields<typeof auth>()],
})
