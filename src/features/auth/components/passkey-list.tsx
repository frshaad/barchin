import { getAuthenticatorName } from '@better-auth/passkey'
import Alert from '@mui/material/Alert'
import Chip from '@mui/material/Chip'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { getLocale, getTranslations } from 'next-intl/server'
import { headers } from 'next/headers'

import { auth } from '@/lib/auth/server'
import { createDateFormatter } from '@/lib/formatters/date'

import { PasskeyActions } from './passkey-actions'

export async function PasskeyList() {
  const requestHeaders = await headers()
  const locale = await getLocale()
  const t = await getTranslations('Auth.passkey')

  const passkeys = await auth.api.listPasskeys({
    headers: requestHeaders,
  })

  if (passkeys.length === 0) {
    return <Alert severity="info">{t('list.empty')}</Alert>
  }

  const dateFormatter = createDateFormatter(locale)

  return (
    <Stack spacing={1.5}>
      {passkeys.map((passkey) => {
        const displayName =
          passkey.name || getAuthenticatorName(passkey.aaguid) || t('list.unnamed')

        const deviceType =
          passkey.deviceType === 'multiDevice'
            ? t('list.multiDevice')
            : passkey.deviceType === 'singleDevice'
              ? t('list.singleDevice')
              : t('list.unknownDevice')

        const createdAt = passkey.createdAt
          ? dateFormatter.format(new Date(passkey.createdAt))
          : null

        return (
          <Paper key={passkey.id} variant="outlined" sx={{ p: 2 }}>
            <Stack spacing={1}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                {displayName}
              </Typography>

              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                <Chip size="small" variant="outlined" label={deviceType} />

                <Chip
                  size="small"
                  variant="outlined"
                  color={passkey.backedUp ? 'success' : 'default'}
                  label={passkey.backedUp ? t('list.backedUp') : t('list.notBackedUp')}
                />
              </Stack>

              {createdAt && (
                <Typography variant="body2" color="text.secondary">
                  {t('list.createdAt', { date: createdAt })}
                </Typography>
              )}

              <PasskeyActions id={passkey.id} name={displayName} />
            </Stack>
          </Paper>
        )
      })}
    </Stack>
  )
}
