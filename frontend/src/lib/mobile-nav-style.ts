import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useMobileNavStyle = create<{
  bottomNav: boolean
  setBottomNav: (enabled: boolean) => void
  liquidGlass: boolean
  setLiquidGlass: (enabled: boolean) => void
  collapseMobileNav: boolean
  setCollapseMobileNav: (enabled: boolean) => void
  selectorsStatusBar: boolean
  setSelectorsStatusBar: (enabled: boolean) => void
}>()(
  persist(
    (set) => ({
      bottomNav: true,
      setBottomNav: (bottomNav) => set({ bottomNav }),
      liquidGlass: true,
      setLiquidGlass: (liquidGlass) => set({ liquidGlass }),
      collapseMobileNav: true,
      setCollapseMobileNav: (collapseMobileNav) => set({ collapseMobileNav }),
      selectorsStatusBar: false,
      setSelectorsStatusBar: (selectorsStatusBar) => set({ selectorsStatusBar }),
    }),
    { name: 'xkeen-mobile-nav-style' }
  )
)
