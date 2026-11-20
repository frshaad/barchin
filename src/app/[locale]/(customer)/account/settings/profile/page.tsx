import type { Metadata } from 'next'

import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { getLocale, getTranslations } from 'next-intl/server'

import { ProfileForm } from '@/features/account/components/profile-form'
import { createPageMetadata } from '@/lib/metadata'
import { requireSessionOrRedirect } from '@/lib/session'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()

  const t = await getTranslations({
    locale,
    namespace: 'AccountSettings.profile',
  })

  return createPageMetadata(t('title'), {
    description: t('description'),
    robots: {
      index: false,
      follow: false,
    },
  })
}

export default async function ProfilePage() {
  const [session, t] = await Promise.all([
    requireSessionOrRedirect({
      callbackURL: '/account/settings/profile',
    }),
    getTranslations('AccountSettings.profile'),
  ])

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, sm: 6 } }}>
      <Stack spacing={3}>
        <Stack spacing={1}>
          <Box
            component="h1"
            sx={{
              typography: 'h5',
              fontWeight: 700,
              m: 0,
            }}
          >
            {t('title')}
          </Box>

          <Typography color="text.secondary" variant="body2">
            {t('description')}
          </Typography>
        </Stack>

        <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
          <Stack spacing={3}>
            <TextField
              label={t('email')}
              value={session.user.email}
              fullWidth
              slotProps={{
                input: {
                  readOnly: true,
                },
              }}
            />

            <ProfileForm name={session.user.name} />
          </Stack>
        </Paper>
      </Stack>
    </Container>
  )
}
