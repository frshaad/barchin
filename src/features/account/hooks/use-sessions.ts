'use client'

import { useCallback, useEffect, useState } from 'react'

import type { Session } from '@/lib/auth/server'

import { authClient } from '@/lib/auth/client'

type Sessions = Session['session'][]

type SessionsState =
  | { status: 'loading'; sessions: Sessions }
  | { status: 'success'; sessions: Sessions }
  | { status: 'refreshing'; sessions: Sessions }
  | { status: 'error'; sessions: Sessions; error: Error }

function toError(error: unknown): Error {
  return error instanceof Error ? error : new Error('Failed to load sessions.')
}

export function useSessions() {
  const [state, setState] = useState<SessionsState>({
    status: 'loading',
    sessions: [],
  })

  const fetchSessions = useCallback(async (): Promise<Sessions> => {
    const { data, error } = await authClient.listSessions()

    if (error) {
      throw new Error(error.message || 'Failed to load sessions.')
    }

    return data ?? []
  }, [])

  const handleError = useCallback((error: unknown) => {
    setState((prev) => ({
      status: 'error',
      sessions: prev.sessions,
      error: toError(error),
    }))
  }, [])

  useEffect(() => {
    let isActive = true

    fetchSessions().then(
      (sessions) => {
        if (isActive) {
          setState({ status: 'success', sessions })
        }
      },
      (error: unknown) => {
        if (isActive) {
          handleError(error)
        }
      },
    )

    return () => {
      isActive = false
    }
  }, [fetchSessions, handleError])

  const refresh = useCallback(async () => {
    setState((current) => {
      if (current.status === 'loading') return current

      return {
        status: 'refreshing',
        sessions: current.sessions,
      }
    })

    try {
      const sessions = await fetchSessions()
      setState({ status: 'success', sessions })
    } catch (error) {
      handleError(error)
    }
  }, [fetchSessions, handleError])

  return {
    ...state,
    isLoading: state.status === 'loading',
    isRefreshing: state.status === 'refreshing',
    refresh,
  }
}
