'use client'

import type { UseFormRegisterReturn } from 'react-hook-form'

import { Visibility, VisibilityOff } from '@mui/icons-material'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import OutlinedInput from '@mui/material/OutlinedInput'
import Stack from '@mui/material/Stack'
import { useTranslations } from 'next-intl'
import { useId, useState } from 'react'

type PasswordFieldProps = {
  label: string
  autoComplete: string
  registration: UseFormRegisterReturn
  error?: string
}

export function PasswordField({ label, autoComplete, registration, error }: PasswordFieldProps) {
  const t = useTranslations('AccountSettings.password')
  const id = useId()
  const [visible, setVisible] = useState(false)

  function getHelperText() {
    switch (error) {
      case 'currentPasswordRequired':
        return t('validation.currentPasswordRequired')
      case 'passwordTooShort':
        return t('validation.passwordTooShort')
      case 'passwordTooLong':
        return t('validation.passwordTooLong')
      case 'confirmPasswordRequired':
        return t('validation.confirmPasswordRequired')
      case 'passwordsDoNotMatch':
        return t('validation.passwordsDoNotMatch')
      case 'passwordMustBeDifferent':
        return t('validation.passwordMustBeDifferent')
      default:
        return ' '
    }
  }

  const helperText = getHelperText()

  return (
    <Stack spacing={0.75}>
      <Box
        component="label"
        htmlFor={id}
        sx={{
          typography: 'body2',
          fontWeight: 500,
        }}
      >
        {label}
      </Box>

      <OutlinedInput
        id={id}
        {...registration}
        type={visible ? 'text' : 'password'}
        autoComplete={autoComplete}
        error={!!error}
        fullWidth
        size="small"
        endAdornment={
          <InputAdornment position="end">
            <IconButton
              type="button"
              aria-label={visible ? t('hidePassword') : t('showPassword')}
              onClick={() => setVisible((prev) => !prev)}
              edge="end"
              size="small"
            >
              {visible ? <VisibilityOff /> : <Visibility />}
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
