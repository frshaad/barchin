'use client'

import Logout from '@mui/icons-material/Logout'
import Refresh from '@mui/icons-material/Refresh'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

import { authClient } from '@/lib/auth/client'

import { useSessions } from '../hooks/use-sessions'
import { SessionItem } from './session-item'
import { SessionsSkeleton } from './sessions-skeleton'

export function SessionsSection() {
  const t = useTranslations('AccountSettings.sessions')

  const { data: sessionData } = authClient.useSession()
  const { sessions, status, isLoading, isRefreshing, refresh } = useSessions()

  const [revokingToken, setRevokingToken] = useState<string | null>(null)
  const [isRevokingOthers, setIsRevokingOthers] = useState(false)
  const [confirmRevokeOthers, setConfirmRevokeOthers] = useState(false)
  const [operationError, setOperationError] = useState<'revokeError' | 'revokeOthersError' | null>(
    null,
  )

  const currentToken = sessionData?.session.token
  const isBusy = revokingToken !== null || isRevokingOthers

  function handleRevokeSession(token: string) {
    setOperationError(null)
    setRevokingToken(token)

    authClient
      .revokeSession({ token })
      .then(({ error }) => {
        if (error) {
          setOperationError('revokeError')
          setRevokingToken(null)
          return
        }

        refresh().then(
          () => setRevokingToken(null),
          () => setRevokingToken(null),
        )
      })
      .catch(() => {
        setOperationError('revokeError')
        setRevokingToken(null)
      })
  }

  function handleRevokeOthers() {
    setOperationError(null)
    setIsRevokingOthers(true)
    setConfirmRevokeOthers(false)

    authClient
      .revokeOtherSessions()
      .then(({ error }) => {
        if (error) {
          setOperationError('revokeOthersError')
          setIsRevokingOthers(false)
          return
        }

        refresh().then(
          () => setIsRevokingOthers(false),
          () => setIsRevokingOthers(false),
        )
      })
      .catch(() => {
        setOperationError('revokeOthersError')
        setIsRevokingOthers(false)
      })
  }

  if (isLoading) {
    return <SessionsSkeleton />
  }

  return (
    <Stack spacing={2}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        sx={{
          justifyContent: 'space-between',
          alignItems: { xs: 'stretch', sm: 'center' },
        }}
        spacing={1.5}
      >
        <Box>
          <Typography variant="h6">{t('title')}</Typography>

          <Typography variant="body2" color="text.secondary">
            {t('count', { count: sessions.length })}
          </Typography>
        </Box>

        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            size="small"
            onClick={() => void refresh()}
            disabled={isBusy || isRefreshing}
            sx={{ minWidth: 100 }}
          >
            <Stack
              direction="row"
              sx={{
                alignItems: 'center',
                gap: 1,
              }}
            >
              {isRefreshing ? (
                <CircularProgress size={16} color="inherit" />
              ) : (
                <Refresh fontSize="small" />
              )}

              {t(isRefreshing ? 'actions.refreshing' : 'actions.refresh')}
            </Stack>
          </Button>

          {sessions.some((item) => item.token !== currentToken) && (
            <Button
              variant="outlined"
              color="error"
              size="small"
              startIcon={<Logout />}
              onClick={() => setConfirmRevokeOthers(true)}
              disabled={isBusy}
            >
              {t('actions.revokeOthers')}
            </Button>
          )}
        </Stack>
      </Stack>

      {operationError && (
        <Alert severity="error" onClose={() => setOperationError(null)}>
          {t(`messages.${operationError}`)}
        </Alert>
      )}

      {status === 'error' && (
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => void refresh()}
              disabled={isRefreshing || isBusy}
            >
              {t('actions.retry')}
            </Button>
          }
        >
          {t('messages.loadError')}
        </Alert>
      )}

      {sessions.length === 0 && status !== 'error' ? (
        <Box
          sx={{
            py: 4,
            textAlign: 'center',
            color: 'text.secondary',
          }}
        >
          <Typography variant="body2">{t('messages.empty')}</Typography>
        </Box>
      ) : (
        <Stack spacing={1.5}>
          {sessions.map((item) => (
            <SessionItem
              key={item.id}
              session={item}
              isCurrent={item.token === currentToken}
              isRevoking={revokingToken === item.token}
              onRevoke={handleRevokeSession}
            />
          ))}
        </Stack>
      )}

      <Dialog open={confirmRevokeOthers} onClose={() => setConfirmRevokeOthers(false)}>
        <DialogTitle>{t('dialog.revokeOthersTitle')}</DialogTitle>

        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            {t('dialog.revokeOthersDescription')}
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setConfirmRevokeOthers(false)}>{t('dialog.cancel')}</Button>

          <Button
            color="error"
            variant="contained"
            onClick={handleRevokeOthers}
            disabled={isRevokingOthers}
          >
            {isRevokingOthers ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              t('dialog.confirm')
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}
