import type { Metadata } from 'next'

import Box from '@mui/material/Box'

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
}

export default function AdminLayout({ children }: LayoutProps<'/[locale]/admin'>) {
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 1120,
        mx: 'auto',
        px: { xs: 2, sm: 3 },
        py: { xs: 3, sm: 5 },
      }}
    >
      {children}
    </Box>
  )
}
