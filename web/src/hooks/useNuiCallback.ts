import { useCallback } from 'react'
import type { NuiCallbackMap, NuiCallbackName } from '@/types/nui'

const IS_FIVEM = window.invokeNative !== undefined

export function useNuiCallback<T extends NuiCallbackName>(callbackName: T): (data: NuiCallbackMap[T]) => Promise<void> {
    return useCallback(
        async (data: NuiCallbackMap[T]) => {
            if (!IS_FIVEM) {
                console.log(`[NUI Mock] Callback "${callbackName}":`, data)
                return
            }

            await fetch(`https://${GetParentResourceName()}/${callbackName}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })
        },
        [callbackName],
    )
}

// Typ-Safe Hilfsfunktion für einmalige Callbacks (ohne Hook)
export async function nuiFetch<T extends NuiCallbackName>(callbackName: T, data: NuiCallbackMap[T]): Promise<void> {
    if (window.invokeNative === undefined) {
        console.log(`[NUI Mock] Fetch "${callbackName}":`, data)
        return
    }

    await fetch(`https://${GetParentResourceName()}/${callbackName}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
}

// Globale FiveM-Typen (damit TypeScript nicht meckert)
declare function GetParentResourceName(): string
declare global {
    interface Window {
        invokeNative?: unknown
    }
}
