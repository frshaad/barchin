'use client'

import Devices from '@mui/icons-material/Devices'
import DevicesOther from '@mui/icons-material/DevicesOther'
import LaptopMac from '@mui/icons-material/LaptopMac'
import Logout from '@mui/icons-material/Logout'
import Smartphone from '@mui/icons-material/Smartphone'
import TabletMac from '@mui/icons-material/TabletMac'
import Tv from '@mui/icons-material/Tv'
import Watch from '@mui/icons-material/Watch'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useLocale, useTranslations } from 'next-intl'

import type { Locale } from '@/i18n/routing'
import type { Session } from '@/lib/auth/server'

import { parseSessionDevice } from '../utils/session-device'

type SessionItemProps = {
  session: Session['session']
  isCurrent: boolean
  isRevoking: boolean
  onRevoke: (token: string) => void
}

function formatRelativeDate(date: Date | string, locale: Locale) {
  const seconds = (new Date(date).getTime() - Date.now()) / 1000

  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 60 * 60 * 24 * 365],
    ['month', 60 * 60 * 24 * 30],
    ['week', 60 * 60 * 24 * 7],
    ['day', 60 * 60 * 24],
    ['hour', 60 * 60],
    ['minute', 60],
  ]

  const formatter = new Intl.RelativeTimeFormat(locale, {
    numeric: 'auto',
  })

  for (const [unit, threshold] of units) {
    if (Math.abs(seconds) >= threshold) {
      return formatter.format(Math.round(seconds / threshold), unit)
    }
  }

  return formatter.format(0, 'second')
}

function isUnavailableIp(ip?: string | null) {
  return !ip || ip === '::' || ip === '0.0.0.0' || /^0{4}(?::0{4}){7}$/.test(ip)
}

export function SessionItem({ session, isCurrent, isRevoking, onRevoke }: SessionItemProps) {
  const locale = useLocale()
  const t = useTranslations('AccountSettings.sessions')
  const deviceInfo = parseSessionDevice(session.userAgent)

  return (
    <Box
      sx={{
        border: 1,
        borderColor: 'divider',
        borderRadius: 2,
        p: 1.5,
      }}
    >
      <Stack
        direction="row"
        spacing={1.5}
        sx={{
          alignItems: 'center',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'action.hover',
            borderRadius: 1.5,
            p: 1,
            flexShrink: 0,
          }}
        >
          {deviceInfo.device === 'Mobile' ? (
            <Smartphone fontSize="medium" />
          ) : deviceInfo.device === 'Tablet' ? (
            <TabletMac fontSize="medium" />
          ) : deviceInfo.device === 'TV' ? (
            <Tv fontSize="medium" />
          ) : deviceInfo.device === 'Wearable' ? (
            <Watch fontSize="medium" />
          ) : deviceInfo.device === 'Embedded' ? (
            <DevicesOther fontSize="medium" />
          ) : deviceInfo.device === 'Desktop' ? (
            <LaptopMac fontSize="medium" />
          ) : (
            <Devices fontSize="medium" />
          )}
        </Box>

        <Stack
          spacing={0.25}
          sx={{
            flex: 1,
            minWidth: 0,
          }}
        >
          <Stack
            direction="row"

            sx={{
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 0.75,
            }}
          >
            <Typography variant="subtitle2">{deviceInfo.browser}</Typography>

            {isCurrent && (
              <Chip
                label={t('status.current')}
                size="small"
                variant="outlined"
                color="primary"
                sx={{
                  height: 22,
                  fontSize: '0.7rem',
                  fontWeight: 600,
                }}
              />
            )}
          </Stack>

          <Typography variant="caption" color="text.secondary">
            {deviceInfo.os} · {t(`device.${deviceInfo.device}`)}
            {' · '}
            {isUnavailableIp(session.ipAddress) ? t('messages.ipUnavailable') : session.ipAddress}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            {t('relativeTime.lastActive', {
              time: formatRelativeDate(session.updatedAt, locale),
            })}
          </Typography>
        </Stack>

        {!isCurrent && (
          <Button
            color="error"
            size="small"
            variant="outlined"
            startIcon={<Logout />}
            loading={isRevoking}
            disabled={isRevoking}
            onClick={() => onRevoke(session.token)}
            sx={{ flexShrink: 0 }}
          >
            {t('actions.revoke')}
          </Button>
        )}
      </Stack>
    </Box>
  )
}
