import type { Metadata } from 'next'

import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { getLocale, getTranslations } from 'next-intl/server'

import { AuthCard } from '@/features/auth/components/auth-card'
import { EmailSignUpForm } from '@/features/auth/components/email-sign-up-form'
import { SocialSignInButtons } from '@/features/auth/components/social-sign-in-buttons'
import { Link, redirect } from '@/i18n/navigation'
import { createPageMetadata } from '@/lib/metadata'
import { getSession } from '@/lib/session'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  const t = await getTranslations({ locale, namespace: 'Auth' })

  return createPageMetadata(t('signUp.title'), {
    description: t('signUp.description'),
    robots: {
      index: false,
      follow: true,
    },
  })
}

type SignupPageProps = {
  searchParams: Promise<{
    oauthError?: string
  }>
}

export default async function SignUpPage({ searchParams }: SignupPageProps) {
  const [{ oauthError }, session, locale, t] = await Promise.all([
    searchParams,
    getSession(),
    getLocale(),
    getTranslations('Auth'),
  ])

  if (session) {
    redirect({ href: '/account/businesses', locale })
  }

  return (
    <AuthCard
      title={t('signUp.title')}
      description={t('signUp.description')}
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
          {t('signUp.footerPrompt')} <Link href="/login">{t('signUp.footerLink')}</Link>
        </Typography>
      }
    >
      <Stack spacing={2.5}>
        <EmailSignUpForm />

        <SocialSignInButtons mode="signUp" hasOAuthError={oauthError === '1'} />
      </Stack>
    </AuthCard>
  )
}
