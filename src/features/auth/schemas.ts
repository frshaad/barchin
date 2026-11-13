import * as z from 'zod'

const emailSchema = z.email({ error: 'email.invalid' }).max(254, { error: 'email.max' })

const signInPasswordSchema = z
  .string()
  .min(1, { error: 'password.required' })
  .max(128, { error: 'password.max' })

const signUpPasswordSchema = z
  .string()
  .min(8, { error: 'password.min' })
  .max(128, { error: 'password.max' })

export const signInSchema = z.object({
  email: emailSchema,
  password: signInPasswordSchema,
  rememberMe: z.boolean(),
})

export const signUpSchema = z
  .object({
    name: z.string().trim().min(2, { error: 'name.min' }).max(100, { error: 'name.max' }),
    email: emailSchema,
    password: signUpPasswordSchema,
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ['confirmPassword'],
    error: 'password.mismatch',
  })

export type SignInFormValues = z.infer<typeof signInSchema>
export type SignUpFormValues = z.infer<typeof signUpSchema>
