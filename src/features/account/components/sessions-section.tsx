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

import { useRouter } from '@/i18n/navigation'
import { authClient } from '@/lib/auth/client'

import { useSessions } from '../hooks/use-sessions'
import { SessionItem } from './session-item'
import { SessionsSkeleton } from './sessions-skeleton'

type SessionAction =
  | { type: 'idle' }
  | { type: 'revoke-session'; token: string }
  | { type: 'revoke-others' }
  | { type: 'revoke-all' }

type ConfirmAction = 'others' | 'all' | null

type OperationError = 'revokeError' | 'revokeOthersError' | 'revokeAllError'

export function SessionsSection() {
  const t = useTranslations('AccountSettings.sessions')
  const tTitle = useTranslations('AccountSettings.security.sessions')
  const router = useRouter()

  const { data: sessionData } = authClient.useSession()
  const { sessions, status, isLoading, isRefreshing, refresh } = useSessions()

  const [action, setAction] = useState<SessionAction>({ type: 'idle' })
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null)
  const [operationError, setOperationError] = useState<OperationError | null>(null)

  const currentToken = sessionData?.session.token
  const isBusy = action.type !== 'idle'

  async function handleRevokeSession(token: string) {
    await authClient.revokeSession(
      { token },
      {
        onRequest() {
          setAction({ type: 'revoke-session', token })
          setOperationError(null)
        },
        onError() {
          setOperationError('revokeError')
        },
        onSuccess() {
          void refresh()
        },
        onResponse() {
          setAction({ type: 'idle' })
        },
      },
    )
  }

  async function handleRevokeOthers() {
    await authClient.revokeOtherSessions(
      {},
      {
        onRequest() {
          setAction({ type: 'revoke-others' })
          setConfirmAction(null)
          setOperationError(null)
        },
        onError() {
          setOperationError('revokeOthersError')
        },
        onSuccess() {
          void refresh()
        },
        onResponse() {
          setAction({ type: 'idle' })
        },
      },
    )
  }

  async function handleRevokeAll() {
    await authClient.revokeSessions(
      {},
      {
        onRequest() {
          setAction({ type: 'revoke-all' })
          setConfirmAction(null)
          setOperationError(null)
        },
        onError() {
          setOperationError('revokeAllError')
        },
        onSuccess() {
          router.replace('/login')
        },
        onResponse() {
          setAction({ type: 'idle' })
        },
      },
    )
  }

  function handleConfirmAction() {
    if (confirmAction === 'others') {
      void handleRevokeOthers()
    } else if (confirmAction === 'all') {
      void handleRevokeAll()
    }
  }

  if (isLoading) {
    return <SessionsSkeleton />
  }

  const hasOtherSessions = sessions.some((item) => item.token !== currentToken)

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
          <Typography variant="h6">{tTitle('title')}</Typography>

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

          {hasOtherSessions && (
            <Button
              variant="outlined"
              color="error"
              size="small"
              startIcon={<Logout />}
              onClick={() => setConfirmAction('others')}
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
              isRevoking={action.type === 'revoke-session' && action.token === item.token}
              onRevoke={handleRevokeSession}
            />
          ))}
        </Stack>
      )}

      {sessions.length > 0 && (
        <Button
          variant="outlined"
          color="error"
          startIcon={<Logout />}
          onClick={() => setConfirmAction('all')}
          disabled={isBusy}
        >
          {t('actions.revokeAll')}
        </Button>
      )}

      <Dialog open={confirmAction !== null} onClose={() => setConfirmAction(null)}>
        <DialogTitle>
          {t(confirmAction === 'all' ? 'dialog.revokeAllTitle' : 'dialog.revokeOthersTitle')}
        </DialogTitle>

        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            {t(
              confirmAction === 'all'
                ? 'dialog.revokeAllDescription'
                : 'dialog.revokeOthersDescription',
            )}
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setConfirmAction(null)}>{t('dialog.cancel')}</Button>

          <Button color="error" variant="contained" onClick={handleConfirmAction} disabled={isBusy}>
            {t(confirmAction === 'all' ? 'dialog.revokeAllConfirm' : 'dialog.confirm')}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}
