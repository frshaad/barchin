'use client'

import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

import type { Passkey } from '@/lib/auth/server'

import { useRouter } from '@/i18n/navigation'
import { authClient } from '@/lib/auth/client'

type PasskeyActionProps = Pick<Passkey, 'id' | 'name'>

type ActionState =
  | { type: 'idle' }
  | { type: 'editing'; name: string }
  | { type: 'saving'; name: string }
  | { type: 'confirming-delete' }
  | { type: 'deleting' }
  | { type: 'error'; action: 'update'; name: string }
  | { type: 'error'; action: 'delete' }

export function PasskeyActions({ id, name }: PasskeyActionProps) {
  const t = useTranslations('Auth.passkey.actions')
  const router = useRouter()

  const [state, setState] = useState<ActionState>({ type: 'idle' })

  const isPending = state.type === 'saving' || state.type === 'deleting'

  const isEditDialogOpen =
    state.type === 'editing' ||
    state.type === 'saving' ||
    (state.type === 'error' && state.action === 'update')

  const isDeleteDialogOpen =
    state.type === 'confirming-delete' ||
    state.type === 'deleting' ||
    (state.type === 'error' && state.action === 'delete')

  const editingName =
    state.type === 'editing' ||
    state.type === 'saving' ||
    (state.type === 'error' && state.action === 'update')
      ? state.name
      : ''

  const hasError = state.type === 'error'

  function closeDialogs() {
    if (!isPending) {
      setState({ type: 'idle' })
    }
  }

  async function handleUpdate() {
    if (state.type !== 'editing' && !(state.type === 'error' && state.action === 'update')) {
      return
    }

    const newName = state.name.trim()

    if (!newName || newName === (name ?? '')) return

    await authClient.passkey.updatePasskey(
      { id, name: newName },
      {
        onRequest() {
          setState({ type: 'saving', name: newName })
        },
        onError() {
          setState({ type: 'error', action: 'update', name: newName })
        },
        onSuccess() {
          setState({ type: 'idle' })
          router.refresh()
        },
        onResponse() {
          setState((current) => (current.type === 'saving' ? { type: 'idle' } : current))
        },
      },
    )
  }

  async function handleDelete() {
    if (
      state.type !== 'confirming-delete' &&
      !(state.type === 'error' && state.action === 'delete')
    ) {
      return
    }

    await authClient.passkey.deletePasskey(
      { id },
      {
        onRequest() {
          setState({ type: 'deleting' })
        },
        onError() {
          setState({ type: 'error', action: 'delete' })
        },
        onSuccess() {
          setState({ type: 'idle' })
          router.refresh()
        },
        onResponse() {
          setState((current) => (current.type === 'deleting' ? { type: 'idle' } : current))
        },
      },
    )
  }

  return (
    <>
      <Stack direction="row" spacing={1}>
        <Button
          size="small"
          variant="outlined"
          disabled={isPending}
          onClick={() => setState({ type: 'editing', name: name ?? '' })}
        >
          {t('rename')}
        </Button>

        <Button
          size="small"
          variant="outlined"
          color="error"
          disabled={isPending}
          onClick={() => setState({ type: 'confirming-delete' })}
        >
          {t('delete')}
        </Button>
      </Stack>

      <Dialog open={isEditDialogOpen} onClose={closeDialogs} fullWidth maxWidth="xs">
        <DialogTitle>{t('renameTitle')}</DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {hasError && (
              <Alert severity="error" role="alert">
                {t('error')}
              </Alert>
            )}

            <TextField
              autoFocus
              fullWidth
              label={t('name')}
              value={editingName}
              disabled={isPending}
              onChange={(event) => setState({ type: 'editing', name: event.target.value })}
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={closeDialogs} disabled={isPending}>
            {t('cancel')}
          </Button>

          <Button
            variant="contained"
            onClick={() => void handleUpdate()}
            disabled={
              (state.type !== 'editing' &&
                !(state.type === 'error' && state.action === 'update')) ||
              !editingName.trim() ||
              editingName.trim() === (name ?? '')
            }
          >
            {state.type === 'saving' ? t('saving') : t('save')}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={isDeleteDialogOpen} onClose={closeDialogs} fullWidth maxWidth="xs">
        <DialogTitle>{t('deleteTitle')}</DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <DialogContentText>{t('deleteDescription')}</DialogContentText>

            {hasError && (
              <Alert severity="error" role="alert">
                {t('error')}
              </Alert>
            )}
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={closeDialogs} disabled={isPending}>
            {t('cancel')}
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={() => void handleDelete()}
            disabled={
              state.type !== 'confirming-delete' &&
              !(state.type === 'error' && state.action === 'delete')
            }
          >
            {state.type === 'deleting' ? t('deleting') : t('confirmDelete')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
