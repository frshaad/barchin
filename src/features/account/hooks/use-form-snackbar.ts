'use client'

import { useState } from 'react'

type FormSnackbarSeverity = 'success' | 'error'

export type FormSnackbarState = {
  message: string
  severity: FormSnackbarSeverity
}

export function useFormSnackbar() {
  const [snackbar, setSnackbar] = useState<FormSnackbarState | null>(null)

  function showSuccess(message: string) {
    setSnackbar({ message, severity: 'success' })
  }

  function showError(message: string) {
    setSnackbar({ message, severity: 'error' })
  }

  function closeSnackbar() {
    setSnackbar(null)
  }

  return {
    snackbar,
    showSuccess,
    showError,
    closeSnackbar,
  }
}
