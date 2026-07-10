// ============================================================
// NUI Message Types
// Hier alle Nachrichten definieren, die von Lua gesendet werden
// ============================================================

export type NuiAction = NotifyMessage | DisplayMenuMessage

export interface DisplayMenuMessage {
    action: 'displayMenu'
    visible: boolean
    data: {}
}

export interface NotifyMessage {
    action: 'notify'
    payload: {
        type: 'success' | 'error' | 'info' | 'warning'
        message: string
    }
}

// ============================================================
// NUI Callback Types
// Hier alle Callbacks definieren, die an Lua gesendet werden
// ============================================================

export interface NuiCallbackMap {
    closeUI: Record<string, never>
    notify: {
        type: 'success' | 'error' | 'info' | 'warning'
        message: string
    }
}

export type NuiCallbackName = keyof NuiCallbackMap
