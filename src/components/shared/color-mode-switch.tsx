'use client'

import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import MonitorIcon from '@mui/icons-material/Monitor'
import { useColorScheme } from '@mui/material/styles'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import { useTranslations } from 'next-intl'

function isColorMode(value: unknown): value is 'light' | 'dark' | 'system' {
  return value === 'light' || value === 'dark' || value === 'system'
}

export function ColorModeSwitch() {
  const t = useTranslations('ThemeMode')
  const { mode, setMode } = useColorScheme()

  if (mode === undefined) {
    return null
  }

  return (
    <ToggleButtonGroup
      exclusive
      size="small"
      color="primary"
      value={mode}
      aria-label={t('label')}
      onChange={(_, value: unknown) => {
        if (isColorMode(value)) {
          setMode(value)
        }
      }}
    >
      <ToggleButton value="light" aria-label={t('light')}>
        <LightModeIcon fontSize="inherit" />
        <span className="ms-2">{t('light')}</span>
      </ToggleButton>

      <ToggleButton value="dark" aria-label={t('dark')}>
        <DarkModeIcon fontSize="inherit" />
        <span className="ms-2">{t('dark')}</span>
      </ToggleButton>

      <ToggleButton value="system" aria-label={t('system')}>
        <MonitorIcon fontSize="inherit" />
        <span className="ms-2">{t('system')}</span>
      </ToggleButton>
    </ToggleButtonGroup>
  )
}
