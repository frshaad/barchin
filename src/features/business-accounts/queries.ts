import 'server-only'
import { prisma } from '@/lib/db/client'
import { requireSessionOrRedirect } from '@/lib/session'

export async function getUserBusinesses() {
  const { user } = await requireSessionOrRedirect()

  return prisma.business.findMany({
    where: {
      members: {
        some: {
          userId: user.id,
        },
      },
    },

    select: {
      id: true,
      name: true,
      phone: true,
      address: true,
      createdAt: true,
      reviewedAt: true,
      status: true,
      rejectionReason: true,
    },

    orderBy: {
      createdAt: 'desc',
    },
  })
}
