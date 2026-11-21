'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import OutlinedInput from '@mui/material/OutlinedInput'
import Snackbar from '@mui/material/Snackbar'
import Stack from '@mui/material/Stack'
import { useTranslations } from 'next-intl'
import { useId, useState } from 'react'
import { useForm } from 'react-hook-form'

import { setPassword } from '@/features/account/actions/set-password'

import { setPasswordSchema, type SetPasswordInput } from '../schemas/password.schema'

type PasswordFieldName = 'newPassword' | 'confirmPassword'

export function SetPasswordForm() {
  const t = useTranslations('AccountSettings.password')
  const id = useId()

  const [visiblePasswords, setVisiblePasswords] = useState<Record<PasswordFieldName, boolean>>({
    newPassword: false,
    confirmPassword: false,
  })

  const [snackbar, setSnackbar] = useState<{
    message: string
    severity: 'success' | 'error'
  } | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<SetPasswordInput>({
    resolver: zodResolver(setPasswordSchema),
    defaultValues: {
      newPassword: '',
      confirmPassword: '',
    },
  })

  function togglePasswordVisibility(field: PasswordFieldName) {
    setVisiblePasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }))
  }

  function renderPasswordField(field: PasswordFieldName, label: string, autoComplete: string) {
    const fieldId = `${id}-${field}`
    const error = errors[field]?.message

    let helperText = ' '

    switch (error) {
      case 'passwordTooShort':
        helperText = t('validation.passwordTooShort')
        break
      case 'passwordTooLong':
        helperText = t('validation.passwordTooLong')
        break
      case 'confirmPasswordRequired':
        helperText = t('validation.confirmPasswordRequired')
        break
      case 'passwordsDoNotMatch':
        helperText = t('validation.passwordsDoNotMatch')
        break
    }

    return (
      <Stack spacing={0.75}>
        <Box
          component="label"
          htmlFor={fieldId}
          sx={{
            typography: 'body2',
            fontWeight: 500,
          }}
        >
          {label}
        </Box>

        <OutlinedInput
          id={fieldId}
          {...register(field)}
          type={visiblePasswords[field] ? 'text' : 'password'}
          autoComplete={autoComplete}
          error={!!error}
          fullWidth
          size="small"
          endAdornment={
            <InputAdornment position="end">
              <IconButton
                aria-label={visiblePasswords[field] ? t('hidePassword') : t('showPassword')}
                onClick={() => togglePasswordVisibility(field)}
                edge="end"
                size="small"
              >
                {visiblePasswords[field] ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          }
        />

        <Box
          component="p"
          sx={{
            typography: 'caption',
            color: error ? 'error.main' : 'text.secondary',
            minHeight: 20,
            m: 0,
          }}
        >
          {helperText}
        </Box>
      </Stack>
    )
  }

  async function onSubmit(values: SetPasswordInput) {
    const result = await setPassword(values)

    if (result?.serverError || !result?.data?.success) {
      setSnackbar({
        message: t('errors.setFailed'),
        severity: 'error',
      })
      return
    }

    reset()
    setSnackbar({
      message: t('setSuccess'),
      severity: 'success',
    })
  }

  return (
    <>
      <Stack
        component="form"
        spacing={2.5}
        onSubmit={(event) => {
          void handleSubmit(onSubmit)(event)
        }}
        noValidate
      >
        {renderPasswordField('newPassword', t('newPassword'), 'new-password')}

        {renderPasswordField('confirmPassword', t('confirmPassword'), 'new-password')}

        <Button
          type="submit"
          variant="contained"
          disabled={!isDirty || isSubmitting}
          loading={isSubmitting}
          sx={{ alignSelf: 'flex-start' }}
        >
          {t('setPassword')}
        </Button>
      </Stack>

      <Snackbar
        open={!!snackbar}
        autoHideDuration={4000}
        onClose={() => setSnackbar(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        {snackbar ? (
          <Alert severity={snackbar.severity} variant="filled" onClose={() => setSnackbar(null)}>
            {snackbar.message}
          </Alert>
        ) : undefined}
      </Snackbar>
    </>
  )
}
