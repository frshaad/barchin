'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import { useHookFormAction } from '@next-safe-action/adapter-react-hook-form/hooks'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'

import { setPassword } from '@/features/account/actions/set-password'
import { useFormSnackbar } from '@/features/account/hooks/use-form-snackbar'

import { setPasswordSchema } from '../schemas/password.schema'
import { FormSnackbar } from './form-snackbar'
import { PasswordField } from './password-field'

export function SetPasswordForm() {
  const t = useTranslations('AccountSettings.password')
  const router = useRouter()
  const { snackbar, showError, closeSnackbar } = useFormSnackbar()

  const { form, action, handleSubmitWithAction } = useHookFormAction(
    setPassword,
    zodResolver(setPasswordSchema),
    {
      formProps: {
        defaultValues: {
          newPassword: '',
          confirmPassword: '',
        },
      },
      actionProps: {
        onSuccess() {
          router.refresh()
        },
        onError({ error }) {
          if (error.serverError) {
            showError(t('errors.setFailed'))
          }
        },
      },
    },
  )

  const { errors, isDirty } = form.formState

  return (
    <>
      <Stack
        component="form"
        spacing={2.5}
        onSubmit={(event) => void handleSubmitWithAction(event)}
        noValidate
      >
        <PasswordField
          label={t('newPassword')}
          autoComplete="new-password"
          registration={form.register('newPassword')}
          error={errors.newPassword?.message}
        />

        <PasswordField
          label={t('confirmPassword')}
          autoComplete="new-password"
          registration={form.register('confirmPassword')}
          error={errors.confirmPassword?.message}
        />

        <Button
          type="submit"
          variant="contained"
          disabled={!isDirty || action.isPending}
          loading={action.isPending}
          sx={{ alignSelf: 'flex-start' }}
        >
          {t('setPassword')}
        </Button>
      </Stack>

      <FormSnackbar snackbar={snackbar} onClose={closeSnackbar} />
    </>
  )
}
