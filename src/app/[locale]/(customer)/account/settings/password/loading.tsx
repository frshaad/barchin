import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'

export default function PasswordLoading() {
  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, sm: 6 } }}>
      <Stack spacing={3}>
        <Stack spacing={1}>
          <Skeleton variant="text" width={190} height={36} />

          <Skeleton variant="text" width="85%" height={24} />
        </Stack>

        <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
          <Stack spacing={2.5}>
            {Array.from({ length: 3 }).map((_, index) => (
              <Box key={index}>
                <Skeleton variant="text" width={130} height={24} />
                <Skeleton variant="rounded" height={40} sx={{ mt: 0.75 }} />
              </Box>
            ))}

            <Skeleton variant="rounded" width="75%" height={32} />

            <Skeleton variant="rounded" width={140} height={36} sx={{ mt: 0.5 }} />
          </Stack>
        </Paper>
      </Stack>
    </Container>
  )
}
