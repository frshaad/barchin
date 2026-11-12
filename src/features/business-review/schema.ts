import * as z from 'zod'

export const businessReviewIdSchema = z.object({
  businessId: z.string().min(1),
})

export const rejectionReasonSchema = z
  .string()
  .trim()
  .min(10, { error: 'reason.min' })
  .max(500, { error: 'reason.max' })

export const rejectionReasonFormSchema = z.object({
  reason: rejectionReasonSchema,
})

export const rejectBusinessRequestSchema = z.object({
  businessId: z.string().min(1),
  reason: rejectionReasonSchema,
})

export type RejectionReasonInput = z.input<typeof rejectionReasonFormSchema>
