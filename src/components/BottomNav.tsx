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
    to: '/journal',
    label: 'Journal',
    icon: <path d="M6 4h10a2 2 0 0 1 2 2v14H8a2 2 0 0 1-2-2V4Zm3 4h6M9 12h5M9 16h4" />,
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
            'flex h-16 w-full max-w-[76px] flex-col items-center justify-center gap-1 rounded-[20px] text-xs font-semibold transition',
            isActive ? 'bg-[rgba(242,138,93,.18)] text-[#22252e]' : 'text-[#706c66]',
          ].join(' ')
        }
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          className="h-5 w-5"
          aria-hidden="true"
        >
          {item.icon}
        </svg>
        <span>{item.label}</span>
      </NavLink>
    )
  }

  const [mapItem, petItem, journalItem, meItem] = navItems

  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-0 z-50 pb-[calc(env(safe-area-inset-bottom)+10px)] pt-2">
      <div className="pointer-events-auto mx-auto grid h-[76px] w-[calc(100%_-_32px)] max-w-[430px] grid-cols-5 items-center justify-items-center rounded-[32px] border border-white/80 bg-[#fffaf1]/90 px-2 py-1 shadow-[0_12px_32px_rgba(34,37,46,.14)] backdrop-blur-xl">
        {renderNavItem(mapItem)}
        {renderNavItem(petItem)}
        <div className="flex h-16 w-full items-center justify-center">
          <button
            aria-current={isRecordActive ? 'page' : undefined}
            aria-label="Record mood capsule"
            className={[
              'record-entry-button flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full border border-white/90 bg-[linear-gradient(135deg,#d9cfe8_0%,#f28a5d_100%)] text-[#22252e] shadow-[0_10px_22px_rgba(242,138,93,.24)] transition hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-[#e8bc52]/30',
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
            <span className="relative z-10 mt-0.5 text-[10px] font-black leading-none">Record</span>
          </button>
        </div>
        {renderNavItem(journalItem)}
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
