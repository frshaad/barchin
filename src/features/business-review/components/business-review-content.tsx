import Divider from '@mui/material/Divider'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { getLocale, getTranslations } from 'next-intl/server'

import { InfoField } from '@/components/shared/info-field'
import { BusinessStatusBadge } from '@/features/business-accounts/components/business-status-badge'
import { getPendingBusinessRequests } from '@/features/business-review/queries'
import { createDateFormatter } from '@/lib/formatters/date'
import { formatPhone } from '@/lib/formatters/phone'

import { BusinessReviewActions } from './business-review-actions'

export async function BusinessReviewContent() {
  const [requests, t, locale] = await Promise.all([
    getPendingBusinessRequests(),
    getTranslations('BusinessReview'),
    getLocale(),
  ])

  const dateFormatter = createDateFormatter(locale, {
    timeStyle: 'short',
  })

  if (requests.length === 0) {
    return (
      <Paper
        variant="outlined"
        sx={{
          minHeight: 240,
          p: { xs: 3, sm: 5 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Stack
          spacing={1.5}
          sx={{
            alignItems: 'center',
            maxWidth: 420,
            textAlign: 'center',
          }}
        >
          <Typography component="h2" variant="h6" sx={{ fontWeight: 600 }}>
            {t('empty.title')}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {t('empty.description')}
          </Typography>
        </Stack>
      </Paper>
    )
  }

  return (
    <Stack spacing={2}>
      {requests.map((request) => (
        <Paper key={request.id} component="article" variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
          <Stack spacing={2.5}>
            {/* Request header */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              sx={{
                alignItems: { xs: 'flex-start', sm: 'center' },
                justifyContent: 'space-between',
              }}
            >
              <Typography component="h2" variant="h6" sx={{ fontWeight: 600 }}>
                {request.name}
              </Typography>

              <BusinessStatusBadge status="PENDING" />
            </Stack>

            <Divider />

            {/* Request details */}
            <Stack
              direction="row"
              sx={{
                flexWrap: 'wrap',
                columnGap: 4,
                rowGap: 2.5,
              }}
            >
              <InfoField label={t('fields.phone')} dir="ltr">
                {formatPhone(request.phone, locale)}
              </InfoField>

              {request.address && (
                <InfoField label={t('fields.address')}>{request.address}</InfoField>
              )}

              <InfoField label={t('fields.requester')}>
                <Stack spacing={0.25}>
                  <Typography variant="body2" dir="ltr">
                    {request.createdBy?.name ||
                      request.createdBy?.email ||
                      t('fields.unknownRequester')}
                  </Typography>

                  {request.createdBy?.email && (
                    <Typography variant="caption" color="text.secondary" dir="ltr">
                      {request.createdBy.email}
                    </Typography>
                  )}
                </Stack>
              </InfoField>

              <InfoField label={t('fields.submittedAt')}>
                {dateFormatter.format(request.createdAt)}
              </InfoField>
            </Stack>

            <Divider />

            {/* Review actions */}
            <BusinessReviewActions businessId={request.id} />
          </Stack>
        </Paper>
      ))}
    </Stack>
  )
}
