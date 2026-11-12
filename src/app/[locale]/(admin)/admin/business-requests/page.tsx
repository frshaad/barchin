import type { Metadata } from 'next'

import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'

import { BusinessReviewContent } from '@/features/business-review/components/business-review-content'
import { BusinessReviewListSkeleton } from '@/features/business-review/components/business-review-skeleton'
import { createPageMetadata } from '@/lib/metadata'
import { requireAdminOrRedirect } from '@/lib/session'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('BusinessReview')

  return createPageMetadata(t('title'))
}

export default async function BusinessRequestsPage() {
  await requireAdminOrRedirect()

  const t = await getTranslations('BusinessReview')

  return (
    <Stack spacing={3}>
      {/* Page header */}
      <Stack spacing={1}>
        <Typography component="h1" variant="h5" sx={{ fontWeight: 700 }}>
          {t('title')}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          {t('description')}
        </Typography>
      </Stack>

      {/* Pending requests */}
      <Suspense fallback={<BusinessReviewListSkeleton />}>
        <BusinessReviewContent />
      </Suspense>
    </Stack>
  )
}
