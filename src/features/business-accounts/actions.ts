'use server'

import { authActionClient } from '@/lib/action-client'
import { prisma } from '@/lib/db/client'

import { businessRequestSchema } from './schema'

export const createBusinessRequest = authActionClient
  .metadata({
    actionName: 'createBusinessRequest',
  })
  .inputSchema(businessRequestSchema)
  .action(async ({ ctx, parsedInput }) => {
    const business = await prisma.business.create({
      data: {
        name: parsedInput.name,
        phone: parsedInput.phone,
        address: parsedInput.address,
        status: 'PENDING',

        createdBy: {
          connect: { id: ctx.auth.user.id },
        },

        members: {
          create: {
            role: 'OWNER',
            user: {
              connect: { id: ctx.auth.user.id },
            },
          },
        },
      },

      select: {
        id: true,
      },
    })

    return {
      businessId: business.id,
    }
  })
