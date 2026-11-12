'use server'

import { revalidatePath } from 'next/cache'

import { adminActionClient } from '@/lib/action-client'
import { prisma } from '@/lib/db/client'
import { AppError } from '@/lib/errors'

import { businessReviewIdSchema, rejectBusinessRequestSchema } from './schema'

async function ensureRequestWasUpdated(businessId: string, count: number) {
  if (count > 0) return

  const business = await prisma.business.findUnique({
    where: { id: businessId },
    select: { id: true },
  })

  if (!business) {
    throw new AppError('NOT_FOUND', 'Business request was not found.')
  }

  throw new AppError('CONFLICT', 'Business request has already been reviewed.')
}

function revalidateBusinessReviewPaths() {
  revalidatePath('/[locale]/admin/business-requests', 'page')
  revalidatePath('/[locale]/account/businesses', 'page')
}

export const approveBusinessRequest = adminActionClient
  .metadata({
    actionName: 'approveBusinessRequest',
  })
  .inputSchema(businessReviewIdSchema)
  .action(async ({ ctx, parsedInput }) => {
    const result = await prisma.business.updateMany({
      where: {
        id: parsedInput.businessId,
        status: 'PENDING',
      },
      data: {
        status: 'APPROVED',
        reviewedById: ctx.auth.user.id,
        reviewedAt: new Date(),
        rejectionReason: null,
      },
    })

    await ensureRequestWasUpdated(parsedInput.businessId, result.count)

    revalidateBusinessReviewPaths()

    return {
      businessId: parsedInput.businessId,
    }
  })

export const rejectBusinessRequest = adminActionClient
  .metadata({
    actionName: 'rejectBusinessRequest',
  })
  .inputSchema(rejectBusinessRequestSchema)
  .action(async ({ ctx, parsedInput }) => {
    const result = await prisma.business.updateMany({
      where: {
        id: parsedInput.businessId,
        status: 'PENDING',
      },
      data: {
        status: 'REJECTED',
        reviewedById: ctx.auth.user.id,
        reviewedAt: new Date(),
        rejectionReason: parsedInput.reason,
      },
    })

    await ensureRequestWasUpdated(parsedInput.businessId, result.count)

    revalidateBusinessReviewPaths()

    return {
      businessId: parsedInput.businessId,
    }
  })
