import 'server-only'
import { betterAuth } from '@next-safe-action/adapter-better-auth'
import { createSafeActionClient } from 'next-safe-action'
import * as z from 'zod'

import { auth } from '@/lib/auth/server'
import { AppError, isAppError, type AppErrorCode } from '@/lib/errors'

type AppServerError = {
  code: AppErrorCode | 'INTERNAL_SERVER_ERROR'
}

export const actionClient = createSafeActionClient({
  defineMetadataSchema() {
    return z.object({
      actionName: z.string().min(1, "Action's name must be added to action's metadata."),
    })
  },

  handleServerError(error, { metadata }): AppServerError {
    if (isAppError(error)) {
      return { code: error.code }
    }

    console.error(`[${metadata.actionName}]`, error)

    return { code: 'INTERNAL_SERVER_ERROR' }
  },
})

export const authActionClient = actionClient.use(
  betterAuth(auth, {
    authorize: ({ authData, next }) => {
      if (!authData) {
        throw new AppError('UNAUTHENTICATED', 'Authentication is required.')
      }

      return next({
        ctx: {
          auth: authData,
        },
      })
    },
  }),
)

export const adminActionClient = authActionClient.use(async ({ ctx, next }) => {
  if (ctx.auth.user.role !== 'admin') {
    throw new AppError('FORBIDDEN', 'Administrator access is required.')
  }

  return next()
})
