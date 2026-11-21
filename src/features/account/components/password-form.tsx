'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import OutlinedInput from '@mui/material/OutlinedInput'
import Snackbar from '@mui/material/Snackbar'
import Stack from '@mui/material/Stack'
import { useTranslations } from 'next-intl'
import { useId, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { authClient } from '@/lib/auth/client'

import { changePasswordSchema, type ChangePasswordInput } from '../schemas/password.schema'

type PasswordFieldName = 'currentPassword' | 'newPassword' | 'confirmPassword'

export function PasswordForm() {
  const t = useTranslations('AccountSettings.password')
  const id = useId()

  const [visiblePasswords, setVisiblePasswords] = useState<Record<PasswordFieldName, boolean>>({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  })

  const [snackbar, setSnackbar] = useState<{
    message: string
    severity: 'success' | 'error'
  } | null>(null)

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
      revokeOtherSessions: true,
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
      case 'currentPasswordRequired':
        helperText = t('validation.currentPasswordRequired')
        break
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
      case 'passwordMustBeDifferent':
        helperText = t('validation.passwordMustBeDifferent')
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

  async function onSubmit(values: ChangePasswordInput) {
    const { currentPassword, newPassword, revokeOtherSessions } = values

    await authClient.changePassword(
      {
        currentPassword,
        newPassword,
        revokeOtherSessions,
      },
      {
        onSuccess() {
          reset()
          setSnackbar({ message: t('success'), severity: 'success' })
        },
        onError({ error }) {
          setSnackbar({
            message:
              error.code === 'INVALID_PASSWORD'
                ? t('errors.currentPasswordIncorrect')
                : t('errors.changeFailed'),
            severity: 'error',
          })
        },
      },
    )
  }

  return (
    <>
      <Stack
        component="form"
        spacing={1.5}
        onSubmit={(event) => {
          void handleSubmit(onSubmit)(event)
        }}
        noValidate
      >
        {renderPasswordField('currentPassword', t('currentPassword'), 'current-password')}

        {renderPasswordField('newPassword', t('newPassword'), 'new-password')}

        {renderPasswordField('confirmPassword', t('confirmPassword'), 'new-password')}

        <Controller
          name="revokeOtherSessions"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              label={t('revokeOtherSessions')}
              control={
                <Checkbox
                  checked={field.value}
                  onChange={(_, checked) => field.onChange(checked)}
                  onBlur={field.onBlur}
                  slotProps={{
                    input: {
                      ref: field.ref,
                    },
                  }}
                />
              }
            />
          )}
        />

        <Button
          type="submit"
          variant="contained"
          disabled={!isDirty || isSubmitting}
          loading={isSubmitting}
          sx={{ alignSelf: 'flex-start' }}
        >
          {t('save')}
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
