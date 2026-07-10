import './App.css'

import { useState, useCallback } from 'react'
import { useNuiMessage } from '@/hooks/useNuiMessage'
import { useNuiCallback } from '@/hooks/useNuiCallback'
import type { DisplayMenuMessage } from '@/types/nui'

export default function App() {
    const [visible, setVisible] = useState(false)

    const closeUI = useNuiCallback('closeUI')

    useNuiMessage<DisplayMenuMessage>(
        'displayMenu',
        useCallback((msg) => {
            setVisible(true)

            if (msg.data) {
            }
        }, []),
    )

    const handleClose = async () => {
        setVisible(false)
        await closeUI({})
    }

    if (!visible) {
        return null
    }

    return <div></div>
}
