import Box from '@mui/material/Box'
import { Suspense } from 'react'

import { CustomerFooter } from '@/components/layouts/customer/customer-footer'
import { CustomerHeader } from '@/components/layouts/customer/customer-header'

function CustomerHeaderFallback() {
  return (
    <Box
      component="header"
      sx={{
        minHeight: 64,
        borderBottom: 1,
        borderColor: 'divider',
      }}
    />
  )
}

export default function CustomerLayout({ children }: React.PropsWithChildren) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100dvh',
      }}
    >
      <Suspense fallback={<CustomerHeaderFallback />}>
        <CustomerHeader />
      </Suspense>

      <Box component="main" sx={{ flex: 1 }}>
        {children}
      </Box>

      <CustomerFooter />
    </Box>
  )
}
