'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'

import { useRouter } from '@/i18n/navigation'
import { authClient } from '@/lib/auth/client'

import { signUpSchema, type SignUpFormValues } from '../schemas'
import { AuthPasswordField } from './auth-password-field'

export function EmailSignUpForm() {
  const t = useTranslations('Auth')
  const tValidation = useTranslations('Auth.validation')
  const router = useRouter()

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  async function onSubmit(values: SignUpFormValues) {
    form.clearErrors('root.server')

    try {
      await authClient.signUp.email(
        {
          name: values.name,
          email: values.email,
          password: values.password,
        },
        {
          onSuccess() {
            router.replace('/account/businesses')
          },
          onError({ error }) {
            const message =
              error.status === 409
                ? t('errors.emailAlreadyExists')
                : error.status === 429
                  ? t('errors.rateLimited')
                  : t('errors.signUp')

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

  const { ref: nameRef, ...nameField } = form.register('name')
  const { ref: emailRef, ...emailField } = form.register('email')
  const { ref: passwordRef, ...passwordField } = form.register('password')
  const { ref: confirmPasswordRef, ...confirmPasswordField } = form.register('confirmPassword')

  const { errors, isSubmitting } = form.formState

  const nameError = errors.name?.message
  const nameErrorMessage =
    nameError === 'name.min'
      ? tValidation('name.min')
      : nameError === 'name.max'
        ? tValidation('name.max')
        : undefined

  const emailError = errors.email?.message
  const emailErrorMessage =
    emailError === 'email.invalid'
      ? tValidation('email.invalid')
      : emailError === 'email.max'
        ? tValidation('email.max')
        : undefined

  const passwordError = errors.password?.message
  const passwordErrorMessage =
    passwordError === 'password.min'
      ? tValidation('password.min')
      : passwordError === 'password.max'
        ? tValidation('password.max')
        : undefined

  const confirmPasswordError = errors.confirmPassword?.message
  const confirmPasswordErrorMessage =
    confirmPasswordError === 'password.mismatch' ? tValidation('password.mismatch') : undefined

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
        {...nameField}
        inputRef={nameRef}
        label={t('signUp.fields.name')}
        autoComplete="name"
        required
        fullWidth
        error={Boolean(errors.name)}
        helperText={nameErrorMessage}
      />

      <TextField
        {...emailField}
        inputRef={emailRef}
        label={t('signUp.fields.email')}
        type="email"
        autoComplete="email"
        required
        fullWidth
        error={Boolean(errors.email)}
        helperText={emailErrorMessage}
      />

      <AuthPasswordField
        {...passwordField}
        inputRef={passwordRef}
        label={t('signUp.fields.password')}
        autoComplete="new-password"
        showPasswordLabel={t('signUp.showPassword')}
        hidePasswordLabel={t('signUp.hidePassword')}
        required
        error={Boolean(errors.password)}
        helperText={passwordErrorMessage}
      />

      <AuthPasswordField
        {...confirmPasswordField}
        inputRef={confirmPasswordRef}
        label={t('signUp.fields.confirmPassword')}
        autoComplete="new-password"
        showPasswordLabel={t('signUp.showPassword')}
        hidePasswordLabel={t('signUp.hidePassword')}
        required
        error={Boolean(errors.confirmPassword)}
        helperText={confirmPasswordErrorMessage}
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
        {isSubmitting ? t('signUp.submitting') : t('signUp.submit')}
      </Button>
    </Stack>
  )
}
