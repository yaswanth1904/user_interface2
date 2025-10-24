import { useState, useCallback } from 'react'

export const useAsyncOperation = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const executeAsync = useCallback(async (operation, devMode = false) => {
    setLoading(true)
    setError(null)

    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 300))

      // Simulate random errors in dev mode
      if (devMode && Math.random() < 0.1) {
        throw new Error('Simulated network error')
      }

      const result = await operation()
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const resetError = useCallback(() => {
    setError(null)
  }, [])

  return {
    loading,
    error,
    executeAsync,
    resetError
  }
}
