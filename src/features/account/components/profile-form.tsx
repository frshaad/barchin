'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Snackbar from '@mui/material/Snackbar'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import { useRouter } from '@/i18n/navigation'
import { authClient } from '@/lib/auth/client'

import { profileSchema, type ProfileInput } from '../schemas/profile.schema'

type ProfileFormProps = {
  name: string
}

export function ProfileForm({ name }: ProfileFormProps) {
  const t = useTranslations('AccountSettings.profile')
  const router = useRouter()

  const [snackbar, setSnackbar] = useState<{
    message: string
    severity: 'success' | 'error'
  } | null>(null)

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
          setSnackbar({ message: t('errors.updateFailed'), severity: 'error' })
        },
        onSuccess() {
          reset({ name: values.name })
          setSnackbar({ message: t('success'), severity: 'success' })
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
