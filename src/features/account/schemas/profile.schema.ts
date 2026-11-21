import * as z from 'zod'

export const profileSchema = z.object({
  name: z.string().trim().min(2, 'nameTooShort').max(32, 'nameTooLong'),
})

export type ProfileInput = z.infer<typeof profileSchema>
