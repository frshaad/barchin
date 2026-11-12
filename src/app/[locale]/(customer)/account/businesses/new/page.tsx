import type { Metadata } from 'next'

import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import { getTranslations } from 'next-intl/server'

import { BusinessRequestForm } from '@/features/business-accounts/components/business-request-form'
import { createPageMetadata } from '@/lib/metadata'
import { requireSessionOrRedirect } from '@/lib/session'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('BusinessRequest')

  return createPageMetadata(t('title'))
}

export default async function NewBusinessPage() {
  await requireSessionOrRedirect()

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 640,
        mx: 'auto',
      }}
    >
      <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3 } }}>
        <BusinessRequestForm />
      </Paper>
    </Box>
  )
}
