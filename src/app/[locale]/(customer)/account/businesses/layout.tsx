import type { Metadata } from 'next'

import Box from '@mui/material/Box'

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
}

export default function BusinessAccountsLayout({
  children,
}: LayoutProps<'/[locale]/account/businesses'>) {
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 960,
        mx: 'auto',
        px: { xs: 2, sm: 3 },
        py: { xs: 3, sm: 5 },
      }}
    >
      {children}
    </Box>
  )
}
