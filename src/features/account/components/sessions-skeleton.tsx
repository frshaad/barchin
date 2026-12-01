import Box from '@mui/material/Box'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'

export function SessionsSkeleton() {
  return (
    <Stack spacing={2}>
      {[1, 2, 3].map((item) => (
        <Box
          key={item}
          sx={{
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            p: 2,
          }}
        >
          <Stack direction="row" spacing={2} sx={{ alignItems: 'flex-start' }}>
            <Skeleton variant="rounded" width={48} height={48} />

            <Stack sx={{ flex: 1 }} spacing={1}>
              <Skeleton width="45%" height={24} />
              <Skeleton width="65%" height={20} />
              <Skeleton width="35%" height={18} />
              <Skeleton width="50%" height={18} />
            </Stack>

            <Skeleton variant="rounded" width={90} height={32} />
          </Stack>
        </Box>
      ))}
    </Stack>
  )
}
