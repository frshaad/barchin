import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'

export default function ProfileLoading() {
  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, sm: 6 } }}>
      <Stack spacing={3}>
        <Stack spacing={1}>
          <Skeleton variant="text" width={180} height={36} />
          <Skeleton variant="text" width={260} />
        </Stack>

        <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
          <Stack spacing={3}>
            <Skeleton variant="rounded" height={56} />
            <Skeleton variant="rounded" width={140} height={36} />
            <Skeleton variant="rounded" height={56} />
          </Stack>
        </Paper>
      </Stack>
    </Container>
  )
}
