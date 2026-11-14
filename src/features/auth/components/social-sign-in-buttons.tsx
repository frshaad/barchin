'use client'

import { SiGithub, SiGoogle, type IconType } from '@icons-pack/react-simple-icons'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'

import type { OAuthProvider } from '@/lib/auth/server'

import { getPathname } from '@/i18n/navigation'
import { authClient } from '@/lib/auth/client'

const providerIcons = {
  google: SiGoogle,
  github: SiGithub,
} satisfies Record<OAuthProvider, IconType>

const providers = Object.keys(providerIcons) as OAuthProvider[]

type SocialSignInButtonsProps = {
  mode: 'signIn' | 'signUp'
  hasOAuthError?: boolean
}

export function SocialSignInButtons({ mode, hasOAuthError = false }: SocialSignInButtonsProps) {
  const t = useTranslations('Auth.social')
  const locale = useLocale()

  const [pendingProvider, setPendingProvider] = useState<OAuthProvider | null>(null)
  const [hasError, setHasError] = useState(false)

  const callbackURL = getPathname({
    href: '/account/businesses',
    locale,
  })

  const errorPath = getPathname({
    href: mode === 'signIn' ? '/login' : '/signup',
    locale,
  })

  async function handleSignIn(provider: OAuthProvider) {
    setPendingProvider(provider)
    setHasError(false)

    try {
      const { error } = await authClient.signIn.social({
        provider,
        callbackURL,
        errorCallbackURL: `${errorPath}?oauthError=1`,
      })

      if (error) {
        setHasError(true)
        setPendingProvider(null)
      }
    } catch {
      setHasError(true)
      setPendingProvider(null)
    }
  }

  return (
    <Stack spacing={2}>
      <Divider>
        <Typography variant="caption" color="text.secondary" sx={{ px: 1 }}>
          {t('divider')}
        </Typography>
      </Divider>

      {(hasOAuthError || hasError) && (
        <Alert severity="error" role="alert">
          {t('error')}
        </Alert>
      )}

      {providers.map((provider) => {
        const Icon = providerIcons[provider]
        const isPending = pendingProvider === provider

        return (
          <Button
            key={provider}
            variant="outlined"
            color="inherit"
            size="large"
            fullWidth
            disabled={pendingProvider !== null}
            aria-busy={isPending}
            startIcon={
              isPending ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <Icon size={20} color="default" />
              )
            }
            onClick={() => {
              void handleSignIn(provider)
            }}
          >
            {isPending
              ? t('loading')
              : t('continueWith', {
                  provider: t(`providers.${provider}`),
                })}
          </Button>
        )
      })}
    </Stack>
  )
}
