import 'server-only'
import type { PrismaClient } from '@/generated/prisma/client'

import { serverEnv } from '@/lib/env/server'

import { createPrismaClient } from './create-client'

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient(serverEnv.DATABASE_URL)

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
