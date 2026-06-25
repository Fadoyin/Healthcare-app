import type { ReactNode } from 'react'

export function DataState({
  loading,
  error,
  onRetry,
  children,
}: {
  loading: boolean
  error: string | null
  onRetry?: () => void
  children: ReactNode
}) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-on-surface-variant">
        <span className="text-body-md">Loading data...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="clinical-card mx-auto max-w-md p-6 text-center">
        <p className="text-body-md text-error">{error}</p>
        {onRetry && (
          <button type="button" onClick={onRetry} className="mt-4 rounded-lg bg-primary px-4 py-2 text-label-md text-on-primary">
            Retry
          </button>
        )}
      </div>
    )
  }

  return children
}
