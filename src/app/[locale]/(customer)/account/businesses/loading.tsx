import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'

import { BusinessListSkeleton } from '@/features/business-accounts/components/business-list-skeleton'

export default function BusinessAccountsLoading() {
  return (
    <Stack spacing={3}>
      {/* Page header */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
        }}
      >
        <Stack spacing={1}>
          <Skeleton variant="text" width={200} height={36} />
          <Skeleton variant="text" width={280} />
        </Stack>

        <Skeleton variant="rounded" width={140} height={36} />
      </Stack>

      {/* Business list */}
      <BusinessListSkeleton />
    </Stack>
  )
}
