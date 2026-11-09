import Chip from '@mui/material/Chip'
import { useTranslations } from 'next-intl'

import type { BusinessStatus } from '@/generated/prisma/enums'

type BusinessStatusBadgeProps = {
  status: BusinessStatus
}

const statusColors = {
  PENDING: 'warning',
  APPROVED: 'success',
  REJECTED: 'error',
} as const satisfies Record<BusinessStatus, 'warning' | 'success' | 'error'>

export function BusinessStatusBadge({ status }: BusinessStatusBadgeProps) {
  const t = useTranslations('BusinessAccounts.status')

  return <Chip label={t(status)} color={statusColors[status]} size="small" variant="outlined" />
}
