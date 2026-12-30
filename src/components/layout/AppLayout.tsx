import React, { useEffect } from 'react'
import { App as CapApp } from '@capacitor/app'
import { StatusBar, Style } from '@capacitor/status-bar'
import { Header } from './Header'
import { MobileNav } from './MobileNav'
import { SyncStatusBar } from './SyncStatusBar'
import { useUI } from '@/hooks/useUI'

interface AppLayoutProps {
  children: React.ReactNode
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const {
    activeView,
    isNoteFullscreen,
    returnToNotesGrid,
    returnToCoursesDashboard,
  } = useUI()
  const isNotesView = activeView === 'notes'

  // Match Android status bar to MatchaNotes warm ceramic canvas
  useEffect(() => {
    StatusBar.setStyle({ style: Style.Light }).catch(() => {})
    StatusBar.setBackgroundColor({ color: '#FBFBF9' }).catch(() => {})
  }, [])

  // Handle Android hardware Back button
  useEffect(() => {
    let removeListener: (() => void) | null = null

    CapApp.addListener('backButton', () => {
      if (isNoteFullscreen) {
        if (activeView === 'courses') {
          returnToCoursesDashboard()
        } else {
          returnToNotesGrid()
        }
        return
      }
      CapApp.minimizeApp().catch(() => {})
    })
      .then((handle) => {
        removeListener = () => {
          handle.remove().catch(() => {})
        }
      })
      .catch(() => {})

    return () => {
      removeListener?.()
    }
  }, [activeView, isNoteFullscreen, returnToNotesGrid, returnToCoursesDashboard])

  return (
    <div className="h-dvh min-h-dvh w-full flex flex-col bg-[#FBFBF9] text-[#19221C] antialiased overflow-hidden select-text">
      {/* Main Workspace Column */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden relative">
        {/* Subtle offline / syncing bar (hidden when online & synced) */}
        <SyncStatusBar />

        {/* Header scoped to Notes grid view */}
        {isNotesView && !isNoteFullscreen && <Header />}

        {/* Main Scrollable View Area */}
        <main className="flex-1 overflow-y-auto overscroll-y-contain momentum-scroll pb-[calc(5.25rem+env(safe-area-inset-bottom,0px))] focus:outline-none">
          {children}
        </main>
      </div>

      {/* Bottom Navigation */}
      <MobileNav />
    </div>
  )
}
