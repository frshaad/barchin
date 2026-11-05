import { createTheme } from '@mui/material/styles'

import { localeDirections, type Locale } from '@/i18n/routing'

export function createAppTheme(locale: Locale) {
  return createTheme({
    direction: localeDirections[locale],

    typography: {
      fontFamily: 'var(--font-app), sans-serif',
    },
  })
}
