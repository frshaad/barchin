import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'

function SectionSkeleton({ rows }: { rows: number }) {
  return (
    <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
      <Stack spacing={2}>
        <Box>
          <Skeleton variant="text" width={140} height={28} />
          <Skeleton variant="text" width="75%" height={20} />
        </Box>

        {Array.from({ length: rows }, (_, index) => (
          <Stack key={index} spacing={1}>
            <Skeleton variant="rounded" height={48} />
          </Stack>
        ))}
      </Stack>
    </Paper>
  )
}

export default function SecurityLoading() {
  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, sm: 6 } }}>
      <Stack spacing={3}>
        <Box>
          <Skeleton variant="text" width={180} height={36} />
          <Skeleton variant="text" width="85%" height={20} />
        </Box>

        <SectionSkeleton rows={1} />
        <SectionSkeleton rows={2} />
        <SectionSkeleton rows={2} />
      </Stack>
    </Container>
  )
}
