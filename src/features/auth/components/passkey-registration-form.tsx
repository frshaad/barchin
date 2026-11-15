'use client'

import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

import { useRouter } from '@/i18n/navigation'
import { authClient } from '@/lib/auth/client'

export function PasskeyRegistrationForm() {
  const t = useTranslations('Auth.passkey')
  const router = useRouter()

  const [name, setName] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<'success' | 'error' | null>(null)

  async function handleSubmit() {
    await authClient.passkey.addPasskey(
      { name: name.trim() || undefined },
      {
        onRequest() {
          setStatus(null)
          setIsSubmitting(true)
        },
        onError() {
          setStatus('error')
        },
        onSuccess() {
          setName('')
          setStatus('success')
          router.refresh()
        },
        onResponse() {
          setIsSubmitting(false)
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

      <TextField
        label={t('registration.name')}
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder={t('registration.namePlaceholder')}
        helperText={t('registration.nameHelper')}
        autoComplete="off"
        fullWidth
        disabled={isSubmitting}
      />

      <Button
        variant="contained"
        size="large"
        onClick={() => void handleSubmit()}
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        startIcon={isSubmitting ? <CircularProgress size={18} color="inherit" /> : undefined}
      >
        {isSubmitting ? t('registration.submitting') : t('registration.submit')}
      </Button>
    </Stack>
  )
}
