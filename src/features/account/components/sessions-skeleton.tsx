import Box from '@mui/material/Box'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'

export function SessionsSkeleton() {
  return (
    <Stack spacing={1.5}>
      {[1, 2, 3].map((item) => (
        <Box
          key={item}
          sx={{
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            p: 1.5,
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Skeleton variant="rounded" width={40} height={40} />

            <Stack spacing={0.25} sx={{ flex: 1, minWidth: 0 }}>
              <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                <Skeleton width="30%" height={22} />
                <Skeleton variant="rounded" width={64} height={22} />
              </Stack>

              <Skeleton width="70%" height={18} />
              <Skeleton width="45%" height={18} />
            </Stack>

            <Skeleton variant="rounded" width={88} height={32} />
          </Stack>
        </Box>
      ))}
    </Stack>
  )
}
