import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useTranslations } from 'next-intl'
import { Suspense } from 'react'

import { BusinessAccountsContent } from '@/features/business-accounts/components/business-accounts-content'
import { BusinessListSkeleton } from '@/features/business-accounts/components/business-list-skeleton'
import { Link } from '@/i18n/navigation'

export default function BusinessAccountsPage() {
  const t = useTranslations('BusinessAccounts')

  return (
    <Box
      component="main"
      sx={{
        width: '100%',
        maxWidth: 960,
        mx: 'auto',
        px: { xs: 2, sm: 3 },
        py: { xs: 3, sm: 5 },
      }}
    >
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
    </Box>
  )
}
