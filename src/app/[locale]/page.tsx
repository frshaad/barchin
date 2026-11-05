import { useTranslations } from 'next-intl'

import { ColorModeSwitch } from '@/components/shared/color-mode-switch'

export default function HomePage() {
  const t = useTranslations('HomePage')

  return (
    <div>
      <h1>{t('title')}</h1>
      <ColorModeSwitch />
    </div>
  )
}
