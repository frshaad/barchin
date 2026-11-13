import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

type AuthCardProps = {
  title: string
  description: string
  footer: React.ReactNode
} & Required<React.PropsWithChildren>

export function AuthCard({ children, description, footer, title }: AuthCardProps) {
  return (
    <Box
      component="main"
      sx={{
        minHeight: '100svh',
        display: 'grid',
        placeItems: 'center',
        px: 2,
        py: { xs: 5, sm: 8 },
      }}
    >
      <Box sx={{ width: '100%', maxWidth: 440 }}>
        <Paper
          component="section"
          variant="outlined"
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 3,
          }}
        >
          <Stack spacing={3}>
            <Stack spacing={1} sx={{ textAlign: 'center' }}>
              <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
                {title}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {description}
              </Typography>
            </Stack>

            {children}

            {footer}
          </Stack>
        </Paper>
      </Box>
    </Box>
  )
}
