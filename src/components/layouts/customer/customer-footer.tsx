import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { getTranslations } from 'next-intl/server'

const currentYear = new Date().getFullYear()

export async function CustomerFooter() {
  const t = await getTranslations('Common')

  return (
    <Box
      component="footer"
      sx={{
        borderTop: 1,
        borderColor: 'divider',
        py: 2,
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="body2" color="text.secondary">
          © {currentYear} {t('brand')}
        </Typography>
      </Container>
    </Box>
  )
}
