'use client'

import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Stack from '@mui/material/Stack'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

import { useRouter } from '@/i18n/navigation'
import { authClient } from '@/lib/auth/client'

type Status = 'idle' | 'pending' | 'success' | 'error'

export function PasskeyRegistrationForm() {
  const t = useTranslations('AccountSettings.passkeys')
  const router = useRouter()

  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit() {
    await authClient.passkey.addPasskey(
      {},
      {
        onRequest() {
          setStatus('pending')
        },
        onError() {
          setStatus('error')
        },
        onSuccess() {
          setStatus('success')
          router.refresh()
        },
        onResponse() {
          setStatus((current) => (current === 'pending' ? 'idle' : current))
        },
      },
    )
  }

  return (
    <Stack spacing={2}>
      {status === 'success' && (
        <Alert severity="success" role="status">
          {t('registration.success')}
        </Alert>
      )}

      {status === 'error' && (
        <Alert severity="error" role="alert">
          {t('registration.error')}
        </Alert>
      )}

      <Button
        variant="contained"
        size="large"
        onClick={() => void handleSubmit()}
        disabled={status === 'pending'}
        aria-busy={status === 'pending'}
        startIcon={
          status === 'pending' ? <CircularProgress size={18} color="inherit" /> : undefined
        }
      >
        {status === 'pending' ? t('registration.submitting') : t('registration.submit')}
      </Button>
    </Stack>
  )
}
