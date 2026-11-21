import * as z from 'zod'

const newPasswordSchema = z.string().min(8, 'passwordTooShort').max(128, 'passwordTooLong')
const confirmPasswordSchema = z.string().min(1, 'confirmPasswordRequired')
z.string().min(1, 'confirmPasswordRequired')

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'currentPasswordRequired'),
    newPassword: newPasswordSchema,
    confirmPassword: confirmPasswordSchema,
    revokeOtherSessions: z.boolean(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'passwordsDoNotMatch',
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    path: ['newPassword'],
    message: 'passwordMustBeDifferent',
  })

export const setPasswordSchema = z
  .object({
    newPassword: newPasswordSchema,
    confirmPassword: confirmPasswordSchema,
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'passwordsDoNotMatch',
  })

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>
export type SetPasswordInput = z.infer<typeof setPasswordSchema>
