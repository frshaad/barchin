'use client'

import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Stack from '@mui/material/Stack'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'

import { signInDemo, signOutDemo } from '../actions/demo-auth'

type DemoAuthActionsProps = {
  isAuthenticated: boolean
}

export function DemoAuthActions({ isAuthenticated }: DemoAuthActionsProps) {
  const t = useTranslations('DemoLogin')
  const router = useRouter()

  const [isPending, startTransition] = useTransition()
  const [hasError, setHasError] = useState(false)

  function handleAction(action: typeof signInDemo | typeof signOutDemo) {
    setHasError(false)

    startTransition(async () => {
      const result = await action()

      if (!result.success) {
        setHasError(true)
        return
      }

      router.refresh()
    })
  }

  return (
    <Stack spacing={2}>
      <Button
        variant="contained"
        color={isAuthenticated ? 'error' : 'primary'}
        size="large"
        fullWidth
        disabled={isPending}
        onClick={() => handleAction(isAuthenticated ? signOutDemo : signInDemo)}
        startIcon={isPending ? <CircularProgress color="inherit" size={18} /> : undefined}
      >
        {isPending ? t('loading') : isAuthenticated ? t('signOut') : t('button')}
      </Button>

      {hasError && (
        <Alert severity="error" role="alert">
          {isAuthenticated ? t('signOutError') : t('signInError')}
        </Alert>
      )}
    </Stack>
  )
}
