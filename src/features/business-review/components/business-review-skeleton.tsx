import Divider from '@mui/material/Divider'
import Paper from '@mui/material/Paper'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'

function BusinessRequestCardSkeleton() {
  return (
    <Paper component="article" variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
      <Stack spacing={2.5}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
          }}
        >
          <Skeleton variant="text" width={200} height={32} />
          <Skeleton variant="rounded" width={100} height={24} />
        </Stack>

        <Divider />

        <Stack
          direction="row"
          sx={{
            flexWrap: 'wrap',
            columnGap: 4,
            rowGap: 2.5,
          }}
        >
          {Array.from({ length: 3 }, (_, index) => (
            <Stack
              key={index}
              spacing={0.5}
              sx={{
                flex: 1,
                minWidth: { xs: '100%', sm: 200 },
              }}
            >
              <Skeleton variant="text" width={90} />
              <Skeleton variant="text" width={150} />
            </Stack>
          ))}
        </Stack>

        <Divider />

        <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
          <Skeleton variant="rounded" width={125} height={36} />
          <Skeleton variant="rounded" width={100} height={36} />
        </Stack>
      </Stack>
    </Paper>
  )
}

export function BusinessReviewListSkeleton() {
  return (
    <Stack spacing={2}>
      <BusinessRequestCardSkeleton />
      <BusinessRequestCardSkeleton />
    </Stack>
  )
}
