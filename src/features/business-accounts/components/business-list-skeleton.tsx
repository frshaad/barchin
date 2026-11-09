import Paper from '@mui/material/Paper'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'

function BusinessCardSkeleton() {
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
          <Skeleton variant="text" width={180} height={32} />
          <Skeleton variant="rounded" width={100} height={24} />
        </Stack>

        <Skeleton variant="rectangular" height={1} />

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
              <Skeleton variant="text" width={80} />
              <Skeleton variant="text" width={130} />
            </Stack>
          ))}
        </Stack>
      </Stack>
    </Paper>
  )
}

export function BusinessListSkeleton() {
  return (
    <Stack spacing={2}>
      <BusinessCardSkeleton />
      <BusinessCardSkeleton />
    </Stack>
  )
}
