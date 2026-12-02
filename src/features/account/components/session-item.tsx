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

import type { Session } from '@/lib/auth/server'

import { formatRelativeDate } from '@/lib/formatters/date'

import { parseSessionDevice } from '../utils/session-device'

type SessionItemProps = {
  session: Session['session']
  isCurrent: boolean
  isRevoking: boolean
  onRevoke: (token: string) => void
}

export function SessionItem({ session, isCurrent, isRevoking, onRevoke }: SessionItemProps) {
  const locale = useLocale()
  const t = useTranslations('AccountSettings.sessions')

  const deviceInfo = parseSessionDevice(session.userAgent)

  const DeviceIcon =
    deviceInfo.device === 'Mobile'
      ? Smartphone
      : deviceInfo.device === 'Tablet'
        ? TabletMac
        : deviceInfo.device === 'TV'
          ? Tv
          : deviceInfo.device === 'Wearable'
            ? Watch
            : deviceInfo.device === 'Embedded'
              ? DevicesOther
              : deviceInfo.device === 'Desktop'
                ? LaptopMac
                : Devices

  const ipAddress =
    !session.ipAddress ||
    session.ipAddress === '::' ||
    session.ipAddress === '0.0.0.0' ||
    /^0{4}(?::0{4}){7}$/i.test(session.ipAddress)
      ? t('messages.ipUnavailable')
      : session.ipAddress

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
          <DeviceIcon fontSize="medium" />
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
            {deviceInfo.os} · {t(`device.${deviceInfo.device}`)} · {ipAddress}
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
