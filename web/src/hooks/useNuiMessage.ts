import { useEffect } from 'react'
import type { NuiAction } from '@/types/nui'

type NuiMessageHandler<T extends NuiAction = NuiAction> = (data: T) => void

/**
 * Hook zum Empfangen von NUI-Nachrichten aus Lua.
 *
 * Verwendung:
 * ```tsx
 * useNuiMessage<SetVisibleMessage>('setVisible', (data) => {
 *   setVisible(data.visible)
 * })
 * ```
 */
export function useNuiMessage<T extends NuiAction>(
  action: T['action'],
  handler: NuiMessageHandler<T>,
) {
  useEffect(() => {
    const listener = (event: MessageEvent) => {
      const data = event.data as NuiAction
      if (data?.action === action) {
        handler(data as T)
      }
    }

    window.addEventListener('message', listener)
    return () => window.removeEventListener('message', listener)
  }, [action, handler])
}
