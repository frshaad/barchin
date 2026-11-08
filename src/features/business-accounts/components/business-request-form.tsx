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
import { useLocale, useTranslations } from 'next-intl'

import { localeDirections } from '@/i18n/routing'

import { createBusinessRequest } from '../actions'
import { businessRequestSchema } from '../schema'

export function BusinessRequestForm() {
  const t = useTranslations('BusinessRequest')
  const tValidation = useTranslations('BusinessRequest.validation')
  const tServerErrors = useTranslations('BusinessRequest.serverErrors')

  const isRtl = localeDirections[useLocale()] === 'rtl'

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
    },
  )

  const { errors } = form.formState

  const nameField = form.register('name')
  const phoneField = form.register('phone')
  const addressField = form.register('address')

  const validationMessages: Record<string, string> = {
    'name.min': tValidation('name.min'),
    'name.max': tValidation('name.max'),
    'phone.required': tValidation('phone.required'),
    'phone.invalid': tValidation('phone.invalid'),
    'address.max': tValidation('address.max'),
  }

  const getValidationMessage = (message?: string) => {
    if (!message) return ' '

    return validationMessages[message] ?? tValidation('invalid')
  }

  const serverErrorCode = action.result.serverError?.code
  const serverErrorMessage = serverErrorCode ? tServerErrors(serverErrorCode) : undefined

  if (action.hasSucceeded) {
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
      aria-busy={action.isPending}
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
        inputRef={nameField.ref}
        label={t('fields.name.label')}
        placeholder={t('fields.name.placeholder')}
        error={!!errors.name}
        helperText={getValidationMessage(errors.name?.message)}
        autoComplete="organization"
        required
        fullWidth
        disabled={action.isPending}
      />

      <TextField
        {...phoneField}
        inputRef={phoneField.ref}
        className={isRtl ? 'phone-field-rtl' : undefined}
        label={t('fields.phone.label')}
        placeholder={t('fields.phone.placeholder')}
        error={!!errors.phone}
        helperText={getValidationMessage(errors.phone?.message)}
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
        sx={{
          '& .MuiInputBase-input': {
            direction: 'ltr',
            textAlign: 'left',
          },
        }}
      />

      <TextField
        {...addressField}
        inputRef={addressField.ref}
        label={t('fields.address.label')}
        placeholder={t('fields.address.placeholder')}
        error={!!errors.address}
        helperText={
          errors.address
            ? getValidationMessage(errors.address.message)
            : t('fields.address.optional')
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
        startIcon={
          action.isPending ? <CircularProgress color="inherit" size={18} aria-hidden /> : undefined
        }
      >
        {action.isPending ? t('submitting') : t('submit')}
      </Button>
    </Stack>
  )
}
