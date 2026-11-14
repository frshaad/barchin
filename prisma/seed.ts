// oxlint-disable no-console

import { createPrismaClient } from '@/lib/db/create-client'
import { serverEnv } from '@/lib/env/server'

const prisma = createPrismaClient(serverEnv.DATABASE_URL)

async function main() {
  console.info('Seeding database...')

  console.info('Database seeded successfully.')
}

async function runSeed() {
  try {
    await main()
  } catch (error: unknown) {
    console.error('Database seed failed:', error)
    process.exitCode = 1
  } finally {
    await prisma.$disconnect()
  }
}

void runSeed()
