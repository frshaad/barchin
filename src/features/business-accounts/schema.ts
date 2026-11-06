import * as z from 'zod'

export const businessRequestSchema = z.object({
  name: z.string().trim().min(2, { error: 'name.min' }).max(100, { error: 'name.max' }),

  phone: z
    .string()
    .trim()
    .min(1, { error: 'phone.required' })
    .regex(/^\+?[\d\s()-]+$/, { error: 'phone.invalid' })
    .refine(
      (value) => {
        const digitCount = value.replace(/\D/g, '').length

        return digitCount >= 8 && digitCount <= 15
      },
      { error: 'phone.invalid' },
    ),

  address: z
    .string()
    .trim()
    .max(300, { error: 'address.max' })
    .transform((value) => value || undefined)
    .optional(),
})

export type BusinessRequestInput = z.input<typeof businessRequestSchema>
export type BusinessRequestData = z.output<typeof businessRequestSchema>
