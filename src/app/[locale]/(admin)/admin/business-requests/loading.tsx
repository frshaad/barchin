import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'

import { BusinessReviewListSkeleton } from '@/features/business-review/components/business-review-skeleton'

export default function BusinessRequestsLoading() {
  return (
    <Stack spacing={3}>
      <Stack spacing={1}>
        <Skeleton variant="text" width={240} height={36} />
        <Skeleton variant="text" width="65%" sx={{ maxWidth: 480 }} />
      </Stack>

      <BusinessReviewListSkeleton />
    </Stack>
  )
}
