import Alert from '@mui/material/Alert'
import Divider from '@mui/material/Divider'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { getLocale, getTranslations } from 'next-intl/server'

import { InfoField } from '@/components/shared/info-field'
import { getUserBusinesses } from '@/features/business-accounts/queries'
import { createDateFormatter } from '@/lib/formatters/date'
import { formatPhone } from '@/lib/formatters/phone'

import { BusinessStatusBadge } from './business-status-badge'

export async function BusinessAccountsContent() {
  const [businesses, t, locale] = await Promise.all([
    getUserBusinesses(),
    getTranslations('BusinessAccounts'),
    getLocale(),
  ])

  const dateFormatter = createDateFormatter(locale)

  if (businesses.length === 0) {
    return (
      <Paper
        variant="outlined"
        sx={{
          minHeight: 220,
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
      {businesses.map((business) => (
        <Paper
          key={business.id}
          component="article"
          variant="outlined"
          sx={{ p: { xs: 2, sm: 3 } }}
        >
          <Stack spacing={2.5}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              sx={{
                alignItems: { xs: 'flex-start', sm: 'center' },
                justifyContent: 'space-between',
              }}
            >
              <Typography component="h2" variant="h6" sx={{ fontWeight: 600 }}>
                {business.name}
              </Typography>

              <BusinessStatusBadge status={business.status} />
            </Stack>

            <Divider />

            <Stack
              direction="row"
              sx={{
                flexWrap: 'wrap',
                columnGap: 4,
                rowGap: 2.5,
              }}
            >
              <InfoField label={t('fields.phone')} dir="ltr">
                {formatPhone(business.phone, locale)}
              </InfoField>

              {business.address && (
                <InfoField label={t('fields.address')}>{business.address}</InfoField>
              )}

              <InfoField label={t('fields.createdAt')}>
                {dateFormatter.format(business.createdAt)}
              </InfoField>

              {business.reviewedAt && (
                <InfoField label={t('fields.reviewedAt')}>
                  {dateFormatter.format(business.reviewedAt)}
                </InfoField>
              )}
            </Stack>

            {business.status === 'REJECTED' && business.rejectionReason && (
              <Alert severity="error" variant="outlined">
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {t('fields.rejectionReason')}
                </Typography>

                <Typography variant="body2" sx={{ mt: 0.5 }}>
                  {business.rejectionReason}
                </Typography>
              </Alert>
            )}
          </Stack>
        </Paper>
      ))}
    </Stack>
  )
}
