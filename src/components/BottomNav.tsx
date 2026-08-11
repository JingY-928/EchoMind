import { useEffect, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  RECORD_ENTRY_STATUS_EVENT,
  type RecordEntryStatus,
} from '../lib/recordEntryStatus'

const navItems = [
  {
    to: '/map',
    label: 'Map',
    icon: <path d="m9 18-5 2V6l5-2 6 2 5-2v14l-5 2-6-2Zm0-14v14m6-12v14" />,
  },
  {
    to: '/pet',
    label: 'Pet',
    icon: <path d="M7 11a5 5 0 0 1 10 0v4a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4v-4Zm2-5 1.4 2M15 6l-1.4 2M10 13h.01M14 13h.01" />,
  },
  {
    to: '/chat',
    label: 'Chat',
    icon: <path d="M5 7.5A3.5 3.5 0 0 1 8.5 4h7A3.5 3.5 0 0 1 19 7.5v4A3.5 3.5 0 0 1 15.5 15H11l-4 4v-4.4A3.5 3.5 0 0 1 5 11.5v-4Z" />,
  },
  {
    to: '/me',
    label: 'Me',
    icon: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7 8a7 7 0 0 0-14 0" />,
  },
]

export function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()
  const [recordStatus, setRecordStatus] = useState<RecordEntryStatus>('idle')
  const [isRecordPressed, setIsRecordPressed] = useState(false)
  const isRecordActive = location.pathname === '/record' || location.pathname === '/emotion'

  useEffect(() => {
    function syncRecordStatus(event: Event) {
      setRecordStatus((event as CustomEvent<RecordEntryStatus>).detail ?? 'idle')
    }

    window.addEventListener(RECORD_ENTRY_STATUS_EVENT, syncRecordStatus)
    return () => window.removeEventListener(RECORD_ENTRY_STATUS_EVENT, syncRecordStatus)
  }, [])

  function openRecordEntry() {
    setIsRecordPressed(true)
    window.setTimeout(() => setIsRecordPressed(false), 360)
    navigate('/record')
  }

  function renderNavItem(item: (typeof navItems)[number]) {
    return (
      <NavLink
        key={item.to}
        to={item.to}
        className={({ isActive }) =>
          [
            'relative flex h-[64px] w-full flex-col items-center justify-center gap-1 text-[11px] font-extrabold transition',
            isActive ? 'text-[#22252e]' : 'text-[#8b867e]',
          ].join(' ')
        }
      >
        {({ isActive }) => (
          <>
            <span
              className={[
                'absolute top-1.5 h-1 w-5 rounded-full transition',
                isActive ? 'bg-[#f28a5d]/70 opacity-100' : 'bg-transparent opacity-0',
              ].join(' ')}
              aria-hidden="true"
            />
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
              strokeWidth={isActive ? '2.1' : '1.8'}
              className="h-[21px] w-[21px]"
          aria-hidden="true"
        >
          {item.icon}
        </svg>
        <span>{item.label}</span>
          </>
        )}
      </NavLink>
    )
  }

  const [mapItem, petItem, chatItem, meItem] = navItems

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#22252e]/[0.06] bg-[#fffaf3] pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto grid h-[68px] w-full max-w-[1180px] grid-cols-5 items-center justify-items-center px-1">
        {renderNavItem(mapItem)}
        {renderNavItem(petItem)}
        <div
          className={[
            'relative flex h-[64px] w-full items-center justify-center transition',
            isRecordActive ? 'text-[#22252e]' : 'text-[#8b867e]',
          ].join(' ')}
        >
          <button
            aria-current={isRecordActive ? 'page' : undefined}
            aria-label="Record mood capsule"
            className={[
              'record-entry-button flex h-12 w-12 items-center justify-center rounded-full border border-white/85 bg-[linear-gradient(135deg,#f6c6a8_0%,#f29a7a_100%)] text-[#2f2b28] shadow-[0_5px_12px_rgba(242,138,93,.16)] transition hover:-translate-y-0.5 hover:brightness-105 focus:outline-none focus:ring-4 focus:ring-[#e8bc52]/22',
              isRecordActive ? 'record-entry-button-active' : '',
              isRecordPressed ? 'record-entry-button-pop' : '',
              recordStatus === 'recording' ? 'record-entry-button-recording' : '',
              recordStatus === 'processing' ? 'record-entry-button-processing' : '',
            ].join(' ')}
            onClick={openRecordEntry}
            type="button"
          >
            <span className="record-entry-ripple" aria-hidden="true" />
            <span className="relative z-10 flex h-6 w-6 items-center justify-center">
              <RecordEntryIcon status={recordStatus} />
            </span>
          </button>
        </div>
        {renderNavItem(chatItem)}
        {renderNavItem(meItem)}
      </div>
    </nav>
  )
}

function RecordEntryIcon({ status }: { status: RecordEntryStatus }) {
  if (status === 'recording') return <WaveformIcon />
  if (status === 'processing') return <ProcessingIcon />
  if (status === 'completed') return <CompletedIcon />
  return <MicrophoneIcon />
}

function MicrophoneIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3Z" />
      <path d="M18 12a6 6 0 0 1-12 0M12 18v3M8 21h8" />
    </svg>
  )
}

function WaveformIcon() {
  return (
    <span aria-hidden="true" className="record-waveform">
      <span />
      <span />
      <span />
      <span />
    </span>
  )
}

function ProcessingIcon() {
  return (
    <svg aria-hidden="true" className="record-processing-icon h-6 w-6" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-30" cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
      <path d="M20 12a8 8 0 0 0-8-8" stroke="currentColor" strokeLinecap="round" strokeWidth="2.4" />
    </svg>
  )
}

function CompletedIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.4"
      viewBox="0 0 24 24"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  )
}
