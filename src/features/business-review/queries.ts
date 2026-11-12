import { prisma } from '@/lib/db/client'
import { requireAdminOrRedirect } from '@/lib/session'
import 'server-only'

export async function getPendingBusinessRequests() {
  await requireAdminOrRedirect()

  return prisma.business.findMany({
    where: {
      status: 'PENDING',
    },

    select: {
      id: true,
      name: true,
      phone: true,
      address: true,
      createdAt: true,

      createdBy: {
        select: {
          name: true,
          email: true,
        },
      },
    },

    orderBy: {
      createdAt: 'asc',
    },
  })
}
