'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useHookFormAction } from '@next-safe-action/adapter-react-hook-form/hooks'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

import type { AppErrorCode } from '@/lib/errors'

import { createBusinessRequest } from '../actions'
import { businessRequestSchema } from '../schema'

type ServerErrorCode = AppErrorCode | 'INTERNAL_SERVER_ERROR'

export function BusinessRequestForm() {
  const t = useTranslations('BusinessRequest')
  const tValidation = useTranslations('BusinessRequest.validation')
  const tServerErrors = useTranslations('BusinessRequest.serverErrors')

  const [isSubmitted, setIsSubmitted] = useState(false)

  const { form, action, handleSubmitWithAction } = useHookFormAction(
    createBusinessRequest,
    zodResolver(businessRequestSchema),
    {
      formProps: {
        defaultValues: {
          name: '',
          phone: '',
          address: '',
        },
        mode: 'onBlur',
      },
      actionProps: {
        onSuccess: () => {
          setIsSubmitted(true)
        },
      },
    },
  )

  const { ref: nameRef, ...nameField } = form.register('name')
  const { ref: phoneRef, ...phoneField } = form.register('phone')

  const { ref: addressRef, ...addressField } = form.register('address')

  const validationMessages: Record<string, string> = {
    'name.min': tValidation('name.min'),
    'name.max': tValidation('name.max'),
    'phone.required': tValidation('phone.required'),
    'phone.invalid': tValidation('phone.invalid'),
    'address.max': tValidation('address.max'),
  }

  const serverErrorMessages = {
    BAD_REQUEST: tServerErrors('BAD_REQUEST'),
    VALIDATION_ERROR: tServerErrors('VALIDATION_ERROR'),
    UNAUTHENTICATED: tServerErrors('UNAUTHENTICATED'),
    FORBIDDEN: tServerErrors('FORBIDDEN'),
    NOT_FOUND: tServerErrors('NOT_FOUND'),
    CONFLICT: tServerErrors('CONFLICT'),
    PRECONDITION_FAILED: tServerErrors('PRECONDITION_FAILED'),
    RATE_LIMITED: tServerErrors('RATE_LIMITED'),
    SERVICE_UNAVAILABLE: tServerErrors('SERVICE_UNAVAILABLE'),
    INTERNAL_SERVER_ERROR: tServerErrors('INTERNAL_SERVER_ERROR'),
  } satisfies Record<ServerErrorCode, string>

  const getValidationMessage = (message?: string) => {
    return message ? validationMessages[message] : undefined
  }

  const serverErrorCode = action.result.serverError?.code
  const serverErrorMessage = serverErrorCode ? serverErrorMessages[serverErrorCode] : undefined

  if (isSubmitted) {
    return (
      <Alert severity="success">
        <Typography sx={{ fontWeight: 600 }}>{t('success.title')}</Typography>
        <Typography variant="body2">{t('success.description')}</Typography>
      </Alert>
    )
  }

  return (
    <Stack
      component="form"
      spacing={2.5}
      onSubmit={(event) => {
        void handleSubmitWithAction(event)
      }}
      noValidate
    >
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {t('title')}
        </Typography>

        <Typography color="text.secondary" variant="body2" sx={{ mt: 0.5 }}>
          {t('description')}
        </Typography>
      </Box>

      {serverErrorMessage && (
        <Alert severity="error" role="alert">
          {serverErrorMessage}
        </Alert>
      )}

      <TextField
        {...nameField}
        inputRef={nameRef}
        label={t('fields.name.label')}
        placeholder={t('fields.name.placeholder')}
        error={!!form.formState.errors.name}
        helperText={getValidationMessage(form.formState.errors.name?.message) ?? ' '}
        autoComplete="organization"
        required
        fullWidth
        disabled={action.isPending}
      />

      <TextField
        {...phoneField}
        inputRef={phoneRef}
        label={t('fields.phone.label')}
        placeholder={t('fields.phone.placeholder')}
        error={!!form.formState.errors.phone}
        helperText={getValidationMessage(form.formState.errors.phone?.message) ?? ' '}
        type="tel"
        required
        fullWidth
        disabled={action.isPending}
        slotProps={{
          htmlInput: {
            dir: 'ltr',
            inputMode: 'tel',
            autoComplete: 'tel',
          },
        }}
      />

      <TextField
        {...addressField}
        inputRef={addressRef}
        label={t('fields.address.label')}
        placeholder={t('fields.address.placeholder')}
        error={!!form.formState.errors.address}
        helperText={
          getValidationMessage(form.formState.errors.address?.message) ??
          t('fields.address.optional')
        }
        multiline
        minRows={3}
        fullWidth
        disabled={action.isPending}
      />

      <Button
        type="submit"
        variant="contained"
        size="large"
        fullWidth
        disabled={action.isPending}
        startIcon={action.isPending ? <CircularProgress color="inherit" size={18} /> : undefined}
      >
        {action.isPending ? t('submitting') : t('submit')}
      </Button>
    </Stack>
  )
}
