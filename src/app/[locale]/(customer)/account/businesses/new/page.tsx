import { Suspense } from 'react'

import { BusinessRequestForm } from '@/features/business-accounts/components/business-request-form'
import { BusinessRequestSkeleton } from '@/features/business-accounts/components/business-request-skeleton'
import { requireSessionOrRedirect } from '@/lib/session'

export default function NewBusinessPage() {
  return (
    <Suspense fallback={<BusinessRequestSkeleton />}>
      <AuthenticatedBusinessRequest />
    </Suspense>
  )
}

async function AuthenticatedBusinessRequest() {
  await requireSessionOrRedirect()

  return <BusinessRequestForm />
}
