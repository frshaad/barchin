import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'

export default function BusinessRequestLoading() {
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 640,
        mx: 'auto',
      }}
    >
      <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3 } }}>
        <Stack spacing={2.5}>
          {/* Form header */}
          <Box>
            <Skeleton variant="text" width={180} height={32} />
            <Skeleton variant="text" width="75%" sx={{ maxWidth: 320 }} />
          </Box>

          {/* Name field */}
          <Stack spacing={0.75}>
            <Skeleton variant="text" width={100} />
            <Skeleton variant="rounded" height={56} />
          </Stack>

          {/* Phone field */}
          <Stack spacing={0.75}>
            <Skeleton variant="text" width={110} />
            <Skeleton variant="rounded" height={56} />
          </Stack>

          {/* Address field */}
          <Stack spacing={0.75}>
            <Skeleton variant="text" width={80} />
            <Skeleton variant="rounded" height={120} />
          </Stack>

          {/* Submit button */}
          <Skeleton variant="rounded" height={48} />
        </Stack>
      </Paper>
    </Box>
  )
}
