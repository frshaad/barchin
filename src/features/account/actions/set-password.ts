'use server'

import { headers } from 'next/headers'

import { authActionClient } from '@/lib/action-client'
import { auth } from '@/lib/auth/server'
import { AppError } from '@/lib/errors'

import { hasPassword } from '../queries'
import { setPasswordSchema } from '../schemas/password.schema'

export const setPassword = authActionClient
  .metadata({ actionName: 'setPassword' })
  .inputSchema(setPasswordSchema)
  .action(async ({ ctx, parsedInput }) => {
    const existingCredential = await hasPassword(ctx.auth.user.id)

    if (existingCredential) {
      throw new AppError('CONFLICT', 'Password is already configured.')
    }

    await auth.api.setPassword({
      body: {
        newPassword: parsedInput.newPassword,
      },
      headers: await headers(),
    })

    return { success: true }
  })
