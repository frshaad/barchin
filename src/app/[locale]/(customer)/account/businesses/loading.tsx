import Box from '@mui/material/Box'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'

import { BusinessListSkeleton } from '@/features/business-accounts/components/business-list-skeleton'

export default function BusinessAccountsLoading() {
  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          alignItems: { xs: 'stretch', sm: 'center' },
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Skeleton variant="text" width={200} height={36} />
          <Skeleton variant="text" width={280} />
        </Box>

        <Skeleton variant="rounded" width={140} height={36} />
      </Stack>

      <BusinessListSkeleton />
    </Stack>
  )
}
