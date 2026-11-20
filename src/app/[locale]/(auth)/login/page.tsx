import type { Metadata } from 'next'

import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { getLocale, getTranslations } from 'next-intl/server'

import { getSafeCallbackURL } from '@/features/auth/callback-url.schema'
import { AuthCard } from '@/features/auth/components/auth-card'
import { EmailSignInForm } from '@/features/auth/components/email-sign-in-form'
import { PasskeySignInButton } from '@/features/auth/components/passkey-sign-in-button'
import { SocialSignInButtons } from '@/features/auth/components/social-sign-in-buttons'
import { Link, redirect } from '@/i18n/navigation'
import { createPageMetadata } from '@/lib/metadata'
import { getSession } from '@/lib/session'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()

  const [t, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'Auth' }),
    getTranslations({ locale, namespace: 'Common' }),
  ])

  return createPageMetadata(t('signIn.title', { brand: tCommon('brand') }), {
    description: t('signIn.description', {
      brand: tCommon('brand'),
    }),
    robots: {
      index: false,
      follow: true,
    },
  })
}

type LoginPageProps = {
  searchParams: Promise<{
    callbackURL?: string | string[]
    oauthError?: string
  }>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const [{ callbackURL, oauthError }, session, locale, t, tCommon] = await Promise.all([
    searchParams,
    getSession(),
    getLocale(),
    getTranslations('Auth'),
    getTranslations('Common'),
  ])

  const safeCallbackURL = getSafeCallbackURL(callbackURL)

  if (session) {
    redirect({ href: safeCallbackURL as never, locale })
  }

  return (
    <AuthCard
      title={t('signIn.title', { brand: tCommon('brand') })}
      description={t('signIn.description', { brand: tCommon('brand') })}
      footer={
        <Typography
          variant="body2"
          sx={{
            textAlign: 'center',
            '& a': {
              color: 'primary.main',
              fontWeight: 600,
              textDecoration: 'none',
              '&:hover': {
                textDecoration: 'underline',
              },
            },
          }}
        >
          {t('signIn.footerPrompt')} <Link href="/signup">{t('signIn.footerLink')}</Link>
        </Typography>
      }
    >
      <Stack spacing={2.5}>
        <EmailSignInForm callbackURL={safeCallbackURL} />

        <SocialSignInButtons
          mode="signIn"
          callbackURL={safeCallbackURL}
          hasOAuthError={oauthError === '1'}
        />

        <PasskeySignInButton callbackURL={safeCallbackURL} />
      </Stack>
    </AuthCard>
  )
}
