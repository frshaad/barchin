'use client'

import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useTranslations } from 'next-intl'
import { useEffect } from 'react'

type AdminErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function AdminError({ error, reset }: AdminErrorProps) {
  const t = useTranslations('BusinessReview.error')

  useEffect(() => {
    console.error('[Admin route error]', error)
  }, [error])

  return (
    <Paper variant="outlined" sx={{ p: { xs: 3, sm: 4 } }}>
      <Stack
        spacing={2}
        sx={{
          alignItems: 'flex-start',
        }}
      >
        <Alert severity="error" sx={{ width: '100%' }}>
          {t('description')}
        </Alert>

        <Typography component="h2" variant="h6" sx={{ fontWeight: 600 }}>
          {t('title')}
        </Typography>

        <Button variant="outlined" onClick={reset}>
          {t('retry')}
        </Button>
      </Stack>
    </Paper>
  )
}
