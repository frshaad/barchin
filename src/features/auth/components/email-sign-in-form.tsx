'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import CircularProgress from '@mui/material/CircularProgress'
import FormControlLabel from '@mui/material/FormControlLabel'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import { useTranslations } from 'next-intl'
import { Controller, useForm } from 'react-hook-form'

import { useRouter } from '@/i18n/navigation'
import { authClient } from '@/lib/auth/client'

import { signInSchema, type SignInFormValues } from '../schemas'
import { AuthPasswordField } from './auth-password-field'

type EmailSignInFormProps = {
  callbackURL: string
}

export function EmailSignInForm({ callbackURL }: EmailSignInFormProps) {
  const t = useTranslations('Auth')
  const tValidation = useTranslations('Auth.validation')
  const router = useRouter()

  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: true,
    },
  })

  async function onSubmit(values: SignInFormValues) {
    form.clearErrors('root.server')

    try {
      await authClient.signIn.email(
        {
          email: values.email,
          password: values.password,
          rememberMe: values.rememberMe,
          callbackURL,
        },
        {
          onSuccess() {
            router.replace(callbackURL as never)
          },
          onError({ error }) {
            const message =
              error.status === 401
                ? t('errors.invalidCredentials')
                : error.status === 429
                  ? t('errors.rateLimited')
                  : t('errors.signIn')

            form.setError('root.server', {
              type: 'server',
              message,
            })
          },
        },
      )
    } catch {
      form.setError('root.server', {
        type: 'server',
        message: t('errors.network'),
      })
    }
  }

  const { ref: emailRef, ...emailField } = form.register('email')
  const { ref: passwordRef, ...passwordField } = form.register('password')

  const { errors, isSubmitting } = form.formState

  const emailError = errors.email?.message
  const emailErrorMessage =
    emailError === 'email.invalid'
      ? tValidation('email.invalid')
      : emailError === 'email.max'
        ? tValidation('email.max')
        : undefined

  const passwordError = errors.password?.message
  const passwordErrorMessage =
    passwordError === 'password.required'
      ? tValidation('password.required')
      : passwordError === 'password.max'
        ? tValidation('password.max')
        : undefined

  return (
    <Stack
      component="form"
      spacing={2.5}
      noValidate
      onSubmit={(event) => {
        void form.handleSubmit(onSubmit)(event)
      }}
    >
      {errors.root?.server?.message && (
        <Alert severity="error" role="alert">
          {errors.root.server.message}
        </Alert>
      )}

      <TextField
        {...emailField}
        inputRef={emailRef}
        label={t('signIn.fields.email')}
        type="email"
        autoComplete="username webauthn"
        required
        fullWidth
        error={Boolean(errors.email)}
        helperText={emailErrorMessage}
      />

      <AuthPasswordField
        {...passwordField}
        inputRef={passwordRef}
        label={t('signIn.fields.password')}
        autoComplete="current-password"
        showPasswordLabel={t('signIn.showPassword')}
        hidePasswordLabel={t('signIn.hidePassword')}
        error={Boolean(errors.password)}
        helperText={passwordErrorMessage}
      />

      <Controller
        name="rememberMe"
        control={form.control}
        render={({ field }) => (
          <FormControlLabel
            label={t('signIn.rememberMe')}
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
        size="large"
        fullWidth
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        startIcon={isSubmitting ? <CircularProgress size={18} color="inherit" /> : undefined}
      >
        {isSubmitting ? t('signIn.submitting') : t('signIn.submit')}
      </Button>
    </Stack>
  )
}
