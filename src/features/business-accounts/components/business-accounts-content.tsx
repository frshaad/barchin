import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { getLocale, getTranslations } from 'next-intl/server'

import { getUserBusinesses } from '@/features/business-accounts/queries'
import { Link } from '@/i18n/navigation'

import { BusinessStatusBadge } from './business-status-badge'

function formatPhone(phone: string, locale: string) {
  if (locale !== 'fa') return phone

  const persianDigits = '۰۱۲۳۴۵۶۷۸۹'

  return phone.replace(/\d/g, (digit) => persianDigits.charAt(Number(digit)))
}

type BusinessFieldProps = {
  label: string
  children: React.ReactNode
  dir?: 'ltr' | 'rtl'
}

function BusinessField({ label, children, dir }: BusinessFieldProps) {
  return (
    <Stack
      spacing={0.5}
      sx={{
        flex: 1,
        minWidth: { xs: '100%', sm: 200 },
      }}
    >
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>

      <Typography variant="body2" dir={dir}>
        {children}
      </Typography>
    </Stack>
  )
}

export async function BusinessAccountsContent() {
  const [businesses, t, locale] = await Promise.all([
    getUserBusinesses(),
    getTranslations('BusinessAccounts'),
    getLocale(),
  ])

  const dateFormatter = new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
  })

  if (businesses.length === 0) {
    return (
      <Paper variant="outlined" sx={{ p: { xs: 3, sm: 5 } }}>
        <Stack
          spacing={1.5}
          sx={{
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <Typography component="h2" variant="h6">
            {t('empty.title')}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {t('empty.description')}
          </Typography>

          <Link href="/account/businesses/new">
            <Button component="span" variant="outlined" sx={{ mt: 1 }}>
              {t('newRequest')}
            </Button>
          </Link>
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
            {/* Business header */}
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

            {/* Business details */}
            <Stack
              direction="row"
              sx={{
                flexWrap: 'wrap',
                columnGap: 4,
                rowGap: 2.5,
              }}
            >
              <BusinessField label={t('fields.phone')} dir="ltr">
                {formatPhone(business.phone, locale)}
              </BusinessField>

              {business.address && (
                <BusinessField label={t('fields.address')}>{business.address}</BusinessField>
              )}

              <BusinessField label={t('fields.createdAt')}>
                {dateFormatter.format(business.createdAt)}
              </BusinessField>

              {business.reviewedAt && (
                <BusinessField label={t('fields.reviewedAt')}>
                  {dateFormatter.format(business.reviewedAt)}
                </BusinessField>
              )}
            </Stack>

            {/* Rejection reason */}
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
