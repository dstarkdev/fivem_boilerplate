import { create } from 'zustand'

interface VehicleKeyMenuState {
    currentMenu: 'selectCategory' | 'selectVehicle' | 'buyKey'
    setCurrentMenu: (menu: 'selectCategory' | 'selectVehicle' | 'buyKey') => void
}

export const useVehicleKeyMenuStore = create<VehicleKeyMenuState>((set) => ({
    currentMenu: 'selectCategory' as 'selectCategory' | 'selectVehicle' | 'buyKey',
    setCurrentMenu: (menu: 'selectCategory' | 'selectVehicle' | 'buyKey') => set({ currentMenu: menu }),
}))
