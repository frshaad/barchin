'use server'

import { headers } from 'next/headers'

import { auth } from '@/lib/auth/server'
import { serverEnv } from '@/lib/env/server'

type ActionResult = {
  success: boolean
}

export async function signInDemo(): Promise<ActionResult> {
  if (!serverEnv.DEMO_ENABLED) {
    return { success: false }
  }

  const { DEMO_EMAIL, DEMO_PASSWORD } = serverEnv

  if (!DEMO_EMAIL || !DEMO_PASSWORD) {
    return { success: false }
  }

  try {
    await auth.api.signInEmail({
      body: {
        email: DEMO_EMAIL,
        password: DEMO_PASSWORD,
        rememberMe: true,
      },
      headers: await headers(),
    })

    return { success: true }
  } catch (error) {
    console.error('[signInDemo]', error)
    return { success: false }
  }
}

export async function signOutDemo(): Promise<ActionResult> {
  try {
    await auth.api.signOut({
      headers: await headers(),
    })

    return { success: true }
  } catch (error) {
    console.error('[signOutDemo]', error)
    return { success: false }
  }
}
