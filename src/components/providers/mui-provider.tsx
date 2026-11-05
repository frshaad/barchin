'use client'

import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter'
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import rtlPlugin from '@mui/stylis-plugin-rtl'
import { useMemo } from 'react'
import { prefixer } from 'stylis'

import { localeDirections, type Locale } from '@/i18n/routing'
import { createAppTheme } from '@/lib/theme'

const ltrCacheOptions = {
  key: 'mui',
  enableCssLayer: true,
}

const rtlCacheOptions = {
  key: 'muirtl',
  enableCssLayer: true,
  stylisPlugins: [prefixer, rtlPlugin],
}

type MuiProviderProps = {
  locale: Locale
  children: React.ReactNode
}

export function MuiProvider({ locale, children }: MuiProviderProps) {
  const direction = localeDirections[locale]

  const theme = useMemo(() => createAppTheme(locale), [locale])

  const cacheOptions = direction === 'rtl' ? rtlCacheOptions : ltrCacheOptions

  return (
    <AppRouterCacheProvider key={direction} options={cacheOptions}>
      <ThemeProvider theme={theme} defaultMode="system" disableTransitionOnChange>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  )
}
