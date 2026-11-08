// oxlint-disable no-console

import { betterAuth } from 'better-auth'

import { createAuthOptions } from '@/lib/auth/config'
import { createPrismaClient } from '@/lib/db/create-client'
import { serverEnv } from '@/lib/env/server'

const prisma = createPrismaClient(serverEnv.DATABASE_URL)

async function seedDemoUser() {
  if (!serverEnv.DEMO_ENABLED) {
    console.info('Demo account seeding is disabled.')
    return
  }

  const email = serverEnv.DEMO_EMAIL?.trim().toLowerCase()
  const password = serverEnv.DEMO_PASSWORD

  if (!email || !password) {
    throw new Error('DEMO_EMAIL and DEMO_PASSWORD are required when DEMO_ENABLED is true.')
  }

  if (password.length < 8 || password.length > 128) {
    throw new Error('DEMO_PASSWORD must be between 8 and 128 characters.')
  }

  const existingUser = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  })

  if (existingUser) {
    console.info('Demo user already exists. Skipping creation.')
    return
  }

  const seedAuth = betterAuth(createAuthOptions(prisma))

  await seedAuth.api.signUpEmail({
    body: {
      name: 'Barchin Demo',
      email,
      password,
    },
  })

  console.info('Demo user created successfully.')
}

async function main() {
  console.info('Seeding database...')

  await seedDemoUser()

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
