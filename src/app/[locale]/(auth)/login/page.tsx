import type { Metadata } from 'next'

import Typography from '@mui/material/Typography'
import { getLocale, getTranslations } from 'next-intl/server'

import { AuthCard } from '@/features/auth/components/auth-card'
import { EmailSignInForm } from '@/features/auth/components/email-sign-in-form'
import { Link, redirect } from '@/i18n/navigation'
import { createPageMetadata } from '@/lib/metadata'
import { getSession } from '@/lib/session'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  const t = await getTranslations({ locale, namespace: 'Auth' })

  return createPageMetadata(t('signIn.title'), {
    description: t('signIn.description'),
    robots: {
      index: false,
      follow: true,
    },
  })
}

export default async function LoginPage() {
  const [session, locale, t] = await Promise.all([
    getSession(),
    getLocale(),
    getTranslations('Auth'),
  ])

  if (session) {
    redirect({ href: '/account/businesses', locale })
  }

  return (
    <AuthCard
      title={t('signIn.title')}
      description={t('signIn.description')}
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
      <EmailSignInForm />
    </AuthCard>
  )
}
