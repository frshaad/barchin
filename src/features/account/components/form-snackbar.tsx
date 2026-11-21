'use client'

import Alert from '@mui/material/Alert'
import Snackbar from '@mui/material/Snackbar'

import type { FormSnackbarState } from '@/features/account/hooks/use-form-snackbar'

type FormSnackbarProps = {
  snackbar: FormSnackbarState | null
  onClose: () => void
}

export function FormSnackbar({ snackbar, onClose }: FormSnackbarProps) {
  return (
    <Snackbar
      open={!!snackbar}
      autoHideDuration={4000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      {snackbar ? (
        <Alert severity={snackbar.severity} variant="filled" onClose={onClose}>
          {snackbar.message}
        </Alert>
      ) : undefined}
    </Snackbar>
  )
}
