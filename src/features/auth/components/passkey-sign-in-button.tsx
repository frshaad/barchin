'use client'

import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

import { useRouter } from '@/i18n/navigation'
import { authClient } from '@/lib/auth/client'

type Status = 'idle' | 'pending' | 'error'

export function PasskeySignInButton() {
  const t = useTranslations('Auth.passkey.signIn')
  const router = useRouter()

  const [status, setStatus] = useState<Status>('idle')

  async function handleSignIn() {
    await authClient.signIn.passkey(
      {},
      {
        onRequest() {
          setStatus('pending')
        },
        onError() {
          setStatus('error')
        },
        onSuccess() {
          router.push('/account/businesses')
        },
        onResponse() {
          setStatus((current) => (current === 'pending' ? 'idle' : current))
        },
      },
    )
  }

  return (
    <>
      {status === 'error' && (
        <Alert severity="error" role="alert">
          {t('error')}
        </Alert>
      )}

      <Button
        variant="outlined"
        size="large"
        fullWidth
        disabled={status === 'pending'}
        aria-busy={status === 'pending'}
        startIcon={
          status === 'pending' ? <CircularProgress size={18} color="inherit" /> : undefined
        }
        onClick={() => void handleSignIn()}
      >
        {status === 'pending' ? t('loading') : t('submit')}
      </Button>
    </>
  )
}
