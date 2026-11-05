import { createEnv } from '@t3-oss/env-nextjs'
import * as z from 'zod'

export const serverEnv = createEnv({
  server: {
    DATABASE_URL: z.url(),

    BETTER_AUTH_SECRET: z.string().min(32, 'better-auth secret must be at least 32 characters'),
    BETTER_AUTH_URL: z.url(),
    GOOGLE_CLIENT_ID: z.string(),
    GOOGLE_CLIENT_SECRET: z.string(),
    GITHUB_CLIENT_ID: z.string(),
    GITHUB_CLIENT_SECRET: z.string(),

    SEED_MODE: z.stringbool().default(false),

    DEMO_ENABLED: z.stringbool().default(false),
    DEMO_EMAIL: z.email().optional(),
    DEMO_PASSWORD: z.string().optional(),
  },
  experimental__runtimeEnv: process.env,
  emptyStringAsUndefined: true,
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
})
