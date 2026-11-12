'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useTranslations } from 'next-intl'
import { useAction } from 'next-safe-action/hooks'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import type { AppErrorCode } from '@/lib/errors'

import { approveBusinessRequest, rejectBusinessRequest } from '../actions'
import { rejectionReasonFormSchema, type RejectionReasonInput } from '../schema'

type BusinessReviewActionsProps = {
  businessId: string
}

export function BusinessReviewActions({ businessId }: BusinessReviewActionsProps) {
  const t = useTranslations('BusinessReview')
  const tValidation = useTranslations('BusinessReview.validation')
  const tServerErrors = useTranslations('BusinessReview.serverErrors')

  const [isRejectDialogOpen, setIsRejectDialogOpen] = useState(false)

  const form = useForm<RejectionReasonInput>({
    resolver: zodResolver(rejectionReasonFormSchema),
    defaultValues: {
      reason: '',
    },
    mode: 'onBlur',
  })

  const approveAction = useAction(approveBusinessRequest)

  const rejectAction = useAction(rejectBusinessRequest, {
    onSuccess: () => {
      setIsRejectDialogOpen(false)
      form.reset()
    },
  })

  const isPending = approveAction.isPending || rejectAction.isPending

  const getServerErrorMessage = (code?: AppErrorCode | 'INTERNAL_SERVER_ERROR') => {
    return code ? tServerErrors(code) : undefined
  }

  const approveError = getServerErrorMessage(approveAction.result.serverError?.code)

  const rejectError = getServerErrorMessage(rejectAction.result.serverError?.code)

  const reasonError = form.formState.errors.reason?.message

  const reasonErrorMessage =
    reasonError === 'reason.min'
      ? tValidation('reason.min')
      : reasonError === 'reason.max'
        ? tValidation('reason.max')
        : undefined

  const reasonField = form.register('reason')

  function handleOpenRejectDialog() {
    form.reset()
    rejectAction.reset()
    setIsRejectDialogOpen(true)
  }

  function handleCloseRejectDialog() {
    if (rejectAction.isPending) return

    setIsRejectDialogOpen(false)
    form.reset()
    rejectAction.reset()
  }

  const handleReject = form.handleSubmit(({ reason }) => {
    rejectAction.execute({
      businessId,
      reason,
    })
  })

  return (
    <Stack spacing={1.5}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1}
        sx={{
          justifyContent: 'flex-end',
        }}
      >
        <Button
          variant="contained"
          color="success"
          disabled={isPending}
          onClick={() => {
            approveAction.execute({ businessId })
          }}
          startIcon={
            approveAction.isPending ? (
              <CircularProgress color="inherit" size={18} aria-hidden />
            ) : undefined
          }
        >
          {approveAction.isPending ? t('actions.approving') : t('actions.approve')}
        </Button>

        <Button
          variant="outlined"
          color="error"
          disabled={isPending}
          onClick={handleOpenRejectDialog}
        >
          {t('actions.reject')}
        </Button>
      </Stack>

      {approveError && (
        <Alert severity="error" role="alert">
          {approveError}
        </Alert>
      )}

      <Dialog open={isRejectDialogOpen} onClose={handleCloseRejectDialog} fullWidth maxWidth="sm">
        <Box
          component="form"
          noValidate
          onSubmit={(event) => {
            void handleReject(event)
          }}
        >
          <DialogTitle>{t('dialog.title')}</DialogTitle>

          <DialogContent>
            <Stack spacing={2} sx={{ pt: 1 }}>
              <Typography variant="body2" color="text.secondary">
                {t('dialog.description')}
              </Typography>

              <TextField
                {...reasonField}
                inputRef={reasonField.ref}
                label={t('dialog.reason')}
                error={!!form.formState.errors.reason}
                helperText={reasonErrorMessage}
                multiline
                minRows={3}
                fullWidth
                required
                disabled={rejectAction.isPending}
                slotProps={{
                  htmlInput: {
                    maxLength: 500,
                  },
                }}
              />

              {rejectError && (
                <Alert severity="error" role="alert">
                  {rejectError}
                </Alert>
              )}
            </Stack>
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button
              color="inherit"
              disabled={rejectAction.isPending}
              onClick={handleCloseRejectDialog}
            >
              {t('dialog.cancel')}
            </Button>

            <Button
              type="submit"
              color="error"
              variant="contained"
              disabled={rejectAction.isPending}
              startIcon={
                rejectAction.isPending ? (
                  <CircularProgress color="inherit" size={18} aria-hidden />
                ) : undefined
              }
            >
              {rejectAction.isPending ? t('actions.rejecting') : t('dialog.confirm')}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Stack>
  )
}
