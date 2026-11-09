import type { Metadata } from 'next'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'

import { BusinessAccountsContent } from '@/features/business-accounts/components/business-accounts-content'
import { BusinessListSkeleton } from '@/features/business-accounts/components/business-list-skeleton'
import { Link } from '@/i18n/navigation'
import { requireSessionOrRedirect } from '@/lib/session'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('BusinessAccounts')

  return {
    title: t('title'),
  }
}

export default function BusinessAccountsPage() {
  return <AuthenticatedBusinessAccountsPage />
}

async function AuthenticatedBusinessAccountsPage() {
  await requireSessionOrRedirect()

  const t = await getTranslations('BusinessAccounts')

  return (
    <Stack spacing={3}>
      {/* Page header */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          alignItems: { xs: 'stretch', sm: 'center' },
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Typography component="h1" variant="h5" sx={{ fontWeight: 700 }}>
            {t('title')}
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {t('description')}
          </Typography>
        </Box>

        <Link href="/account/businesses/new">
          <Button component="span" variant="contained">
            {t('newRequest')}
          </Button>
        </Link>
      </Stack>

      {/* Business accounts */}
      <Suspense fallback={<BusinessListSkeleton />}>
        <BusinessAccountsContent />
      </Suspense>
    </Stack>
  )
}
