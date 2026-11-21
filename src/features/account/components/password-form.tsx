'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import Stack from '@mui/material/Stack'
import { useTranslations } from 'next-intl'
import { Controller, useForm } from 'react-hook-form'

import { useFormSnackbar } from '@/features/account/hooks/use-form-snackbar'
import { authClient } from '@/lib/auth/client'

import { changePasswordSchema, type ChangePasswordInput } from '../schemas/password.schema'
import { FormSnackbar } from './form-snackbar'
import { PasswordField } from './password-field'

export function PasswordForm() {
  const t = useTranslations('AccountSettings.password')
  const { snackbar, showSuccess, showError, closeSnackbar } = useFormSnackbar()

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
          showSuccess(t('success'))
        },
        onError({ error }) {
          showError(
            error.code === 'INVALID_PASSWORD'
              ? t('errors.currentPasswordIncorrect')
              : t('errors.changeFailed'),
          )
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
        <PasswordField
          label={t('currentPassword')}
          autoComplete="current-password"
          registration={register('currentPassword')}
          error={errors.currentPassword?.message}
        />

        <PasswordField
          label={t('newPassword')}
          autoComplete="new-password"
          registration={register('newPassword')}
          error={errors.newPassword?.message}
        />

        <PasswordField
          label={t('confirmPassword')}
          autoComplete="new-password"
          registration={register('confirmPassword')}
          error={errors.confirmPassword?.message}
        />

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

      <FormSnackbar snackbar={snackbar} onClose={closeSnackbar} />
    </>
  )
}
