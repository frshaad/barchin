import 'server-only'
import { prisma } from '@/lib/db/client'

export async function hasPassword(userId: string): Promise<boolean> {
  const account = await prisma.account.findFirst({
    where: {
      userId,
      providerId: 'credential',
    },
    select: {
      id: true,
    },
  })

  return account !== null
}
