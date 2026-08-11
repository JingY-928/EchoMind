import { Outlet, useLocation } from 'react-router-dom'
import { BottomNav } from './BottomNav'
import { LogoMark } from './LogoMark'

const pageTitles: Record<string, string> = {
  '/record': 'Voice Capsule',
  '/emotion': 'Pick a Mood',
  '/map': 'Emotion Map',
  '/pet': 'Pet Room',
  '/chat': 'Chat',
  '/pet/closet': 'Tiny Closet',
  '/journal': 'Weekly Journal',
  '/me': 'My Shelf',
  '/login': 'Log In',
  '/register': 'Register',
}

export function AppShell() {
  const location = useLocation()
  const title = pageTitles[location.pathname] ?? 'EchoMind'
  const shouldShowHeader = location.pathname === '/map'

  return (
    <div className="mobile-frame relative flex min-h-screen flex-col overflow-x-hidden">
      {shouldShowHeader ? (
        <header className="sticky top-0 z-20 border-b border-[#22252e]/10 bg-[#ede8df]/82 px-5 pb-4 pt-5 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <LogoMark />
            <a className="soft-button min-h-11 px-4 text-sm" href="/record">
              Drop a feeling
            </a>
          </div>
          <p className="mt-3 text-sm font-extrabold text-[#706c66]">{title}</p>
        </header>
      ) : null}
      <main
        className={[
          'pageContent flex-1 px-5 md:px-8',
          shouldShowHeader ? 'pt-5' : 'pt-[calc(18px+env(safe-area-inset-top))]',
        ].join(' ')}
      >
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
