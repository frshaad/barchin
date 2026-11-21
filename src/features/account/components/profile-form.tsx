'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'

import { useFormSnackbar } from '@/features/account/hooks/use-form-snackbar'
import { useRouter } from '@/i18n/navigation'
import { authClient } from '@/lib/auth/client'

import { profileSchema, type ProfileInput } from '../schemas/profile.schema'
import { FormSnackbar } from './form-snackbar'

type ProfileFormProps = {
  name: string
}

export function ProfileForm({ name }: ProfileFormProps) {
  const t = useTranslations('AccountSettings.profile')
  const router = useRouter()
  const { snackbar, showSuccess, showError, closeSnackbar } = useFormSnackbar()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name },
  })

  async function onSubmit(values: ProfileInput) {
    await authClient.updateUser(
      { name: values.name },
      {
        onError() {
          showError(t('errors.updateFailed'))
        },
        onSuccess() {
          reset({ name: values.name })
          showSuccess(t('success'))
          router.refresh()
        },
      },
    )
  }

  const nameError = errors.name?.message

  const nameHelperText =
    nameError === 'nameTooShort'
      ? t('validation.nameTooShort')
      : nameError === 'nameTooLong'
        ? t('validation.nameTooLong')
        : ' '

  return (
    <>
      <Stack
        component="form"
        spacing={3}
        onSubmit={(event) => {
          void handleSubmit(onSubmit)(event)
        }}
        noValidate
      >
        <TextField
          {...register('name')}
          label={t('name')}
          error={!!errors.name}
          helperText={nameHelperText}
          fullWidth
          autoComplete="name"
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
