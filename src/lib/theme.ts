import { createTheme } from '@mui/material/styles'

import { localeDirections, type Locale } from '@/i18n/routing'

export function createAppTheme(locale: Locale) {
  return createTheme({
    direction: localeDirections[locale],

    cssVariables: {
      colorSchemeSelector: 'data',
    },

    colorSchemes: {
      light: true,
      dark: true,
    },

    typography: {
      fontFamily: 'var(--font-app), sans-serif',
    },

    components: {
      MuiStack: {
        defaultProps: {
          useFlexGap: true,
        },
      },

      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
          },
        },
      },
    },
  })
}
