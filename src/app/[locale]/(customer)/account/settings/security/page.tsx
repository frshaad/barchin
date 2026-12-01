import type { Metadata } from 'next'

import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import { getLocale, getTranslations } from 'next-intl/server'

import { PasswordForm } from '@/features/account/components/password-form'
import { SessionsSection } from '@/features/account/components/sessions-section'
import { SetPasswordForm } from '@/features/account/components/set-password-form'
import { hasPassword } from '@/features/account/queries'
import { createPageMetadata } from '@/lib/metadata'
import { requireSessionOrRedirect } from '@/lib/session'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  const t = await getTranslations({
    locale,
    namespace: 'AccountSettings.password',
  })

  return createPageMetadata(t('title'), {
    description: t('description'),
    robots: {
      index: false,
      follow: true,
    },
  })
}

export default async function PasswordPage() {
  const [session, t] = await Promise.all([
    requireSessionOrRedirect({
      callbackURL: '/account/settings/password',
    }),
    getTranslations('AccountSettings.password'),
  ])

  const passwordExists = await hasPassword(session.user.id)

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

          <Box
            component="p"
            sx={{
              typography: 'body2',
              color: 'text.secondary',
              m: 0,
            }}
          >
            {t('description')}
          </Box>
        </Stack>

        <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
          {passwordExists ? <PasswordForm /> : <SetPasswordForm />}
        </Paper>

        <SessionsSection />
      </Stack>
    </Container>
  )
}
