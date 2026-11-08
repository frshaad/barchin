import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { DemoAuthActions } from '@/features/auth/components/demo-auth-actions'
import { serverEnv } from '@/lib/env/server'
import { getSession } from '@/lib/session'

export default async function DemoPage() {
  if (!serverEnv.DEMO_ENABLED) {
    notFound()
  }

  const [t, session] = await Promise.all([getTranslations('DemoLogin'), getSession()])

  return (
    <Box component="main" className="flex min-h-full items-center justify-center p-4">
      <Paper
        variant="outlined"
        sx={{
          width: '100%',
          maxWidth: 420,
          p: 3,
        }}
      >
        <Stack spacing={2.5}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 400 }}>
              {t('title')}
            </Typography>

            <Typography color="text.secondary" variant="body2" sx={{ mt: 1 }}>
              {session ? t('authenticated') : t('description')}
            </Typography>
          </Box>

          <DemoAuthActions isAuthenticated={!!session} />
        </Stack>
      </Paper>
    </Box>
  )
}
