import type { ReactNode } from 'react'

import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

type InfoFieldProps = {
  label: string
  children: ReactNode
  dir?: 'ltr' | 'rtl'
}

export function InfoField({ label, children, dir }: InfoFieldProps) {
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
