'use client'

import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useTranslations } from 'next-intl'
import { useEffect } from 'react'

type AccountErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function AccountError({ error, reset }: AccountErrorProps) {
  const t = useTranslations('AccountError')

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <Box sx={{ width: '100%', maxWidth: 960, mx: 'auto' }}>
      <Alert severity="error" variant="outlined">
        <Stack spacing={1.5}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            {t('title')}
          </Typography>

          <Typography variant="body2">{t('description')}</Typography>

          <Box>
            <Button variant="outlined" color="inherit" onClick={reset}>
              {t('retry')}
            </Button>
          </Box>
        </Stack>
      </Alert>
    </Box>
  )
}
