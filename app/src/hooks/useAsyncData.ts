import { useEffect, useState } from 'react'

interface UseAsyncDataOptions {
  pollInterval?: number
}

export function useAsyncData<T>(
  fetcher: () => Promise<T>,
  deps: unknown[] = [],
  options?: UseAsyncDataOptions,
) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const reload = async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetcher()
      setData(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void reload()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  useEffect(() => {
    if (!options?.pollInterval) return
    const interval = window.setInterval(() => {
      void reload()
    }, options.pollInterval)
    return () => window.clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, options?.pollInterval])

  return { data, loading, error, reload }
}

export const LIVE_POLL_MS = 5000
