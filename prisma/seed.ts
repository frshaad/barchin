// oxlint-disable no-console
import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

import { PrismaClient } from '@/generated/prisma/client'
import { serverEnv } from '@/lib/env/server'

const connectionString = serverEnv.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL is not defined')
}

const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.info('Seeding database...')

  const demoUserId = true // check if demo user exists

  if (demoUserId) {
    // Seed demo-specific application data here.
    //
    // Example:
    //
    // await prisma.project.upsert({
    //   where: {
    //     userId_slug: {
    //       userId: demoUserId,
    //       slug: 'demo-project',
    //     },
    //   },
    //   update: {},
    //   create: {
    //     userId: demoUserId,
    //     name: 'Demo Project',
    //     slug: 'demo-project',
    //   },
    // })
  }

  console.info('Database seeded successfully.')
}

async function runSeed(): Promise<void> {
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
