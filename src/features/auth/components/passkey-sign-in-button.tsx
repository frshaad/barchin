'use client'

import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'

import { useRouter } from '@/i18n/navigation'
import { authClient } from '@/lib/auth/client'

type Status = 'idle' | 'pending' | 'error'

type PasskeySignInButtonProps = {
  callbackURL: string
}

export function PasskeySignInButton({ callbackURL }: PasskeySignInButtonProps) {
  const t = useTranslations('Auth.passkey.signIn')
  const router = useRouter()

  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    let isActive = true

    async function enableConditionalUI() {
      if (
        typeof PublicKeyCredential === 'undefined' ||
        typeof PublicKeyCredential.isConditionalMediationAvailable !== 'function'
      ) {
        return
      }

      const isAvailable = await PublicKeyCredential.isConditionalMediationAvailable()

      if (!isActive || !isAvailable) return

      await authClient.signIn.passkey(
        { autoFill: true },
        {
          onSuccess() {
            if (isActive) {
              router.replace(callbackURL as never)
            }
          },
        },
      )
    }

    void enableConditionalUI().catch(() => {})

    return () => {
      isActive = false
    }
  }, [callbackURL, router])

  async function handleSignIn() {
    try {
      await authClient.signIn.passkey(
        { autoFill: false },
        {
          onRequest() {
            setStatus('pending')
          },
          onError() {
            setStatus('error')
          },
          onSuccess() {
            router.replace(callbackURL as never)
          },
          onResponse() {
            setStatus((current) => (current === 'pending' ? 'idle' : current))
          },
        },
      )
    } catch {
      setStatus('error')
    }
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
