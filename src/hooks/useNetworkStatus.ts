import { useState, useEffect } from 'react'
import { Network } from '@capacitor/network'

export function useNetworkStatus() {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  )

  useEffect(() => {
    let mounted = true
    let removeCapListener: (() => void) | null = null

    const init = async () => {
      try {
        const status = await Network.getStatus()
        if (mounted) setIsOnline(status.connected)

        const handle = await Network.addListener(
          'networkStatusChange',
          (nextStatus) => {
            if (mounted) setIsOnline(nextStatus.connected)
          }
        )
        removeCapListener = () => {
          handle.remove().catch(() => {})
        }
      } catch {
        // Fallback to browser events when running outside Capacitor
      }
    }

    init()

    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      mounted = false
      removeCapListener?.()
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  return { isOnline }
}
