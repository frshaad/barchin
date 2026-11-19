import * as z from 'zod'

export const callbackURLSchema = z
  .string()
  .trim()
  .min(1)
  .max(2048)
  .refine((value) => {
    if (!value.startsWith('/') || value.startsWith('//') || value.includes('\\')) {
      return false
    }

    try {
      const url = new URL(value, 'https://barchin.invalid')

      return (
        url.origin === 'https://barchin.invalid' &&
        url.pathname !== '/login' &&
        url.pathname !== '/signup'
      )
    } catch {
      return false
    }
  })

export const DEFAULT_CALLBACK_URL = '/account/businesses'

export function getSafeCallbackURL(value: unknown): string {
  const result = callbackURLSchema.safeParse(value)

  return result.success ? result.data : DEFAULT_CALLBACK_URL
}
