import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'

function BusinessCardSkeleton() {
  return (
    <Paper component="article" variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
      <Stack spacing={2.5}>
        {/* Business header */}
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

        {/* Business details */}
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

export default function BusinessAccountsLoading() {
  return (
    <Box
      component="main"
      sx={{
        width: '100%',
        maxWidth: 960,
        mx: 'auto',
        px: { xs: 2, sm: 3 },
        py: { xs: 3, sm: 5 },
      }}
    >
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

        {/* Business cards */}
        <Stack spacing={2}>
          <BusinessCardSkeleton />
          <BusinessCardSkeleton />
        </Stack>
      </Stack>
    </Box>
  )
}
