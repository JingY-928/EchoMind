import { useEffect, useState } from 'react'
import type { SavedCapsule } from '../lib/capsulesApi'
import { getCapsuleAudio } from '../lib/audioStore'
import { getTemplate } from '../lib/mockData'

type CapsuleDetailModalProps = {
  capsule: SavedCapsule | null
  onClose: () => void
}

export function CapsuleDetailModal({ capsule, onClose }: CapsuleDetailModalProps) {
  const [audioUrl, setAudioUrl] = useState('')
  const [hasAudio, setHasAudio] = useState(false)

  useEffect(() => {
    if (!capsule) {
      setAudioUrl('')
      setHasAudio(false)
      return
    }

    let objectUrl = ''
    let isMounted = true

    if (capsule.publicAudioUrl) {
      setAudioUrl(capsule.publicAudioUrl)
      setHasAudio(true)
      return () => {
        isMounted = false
      }
    }

    getCapsuleAudio(capsule.id)
      .then((audio) => {
        if (!isMounted || !audio) {
          if (isMounted) {
            if (!capsule.publicAudioUrl) {
              setAudioUrl('')
              setHasAudio(false)
            }
          }
          return
        }

        objectUrl = URL.createObjectURL(audio.blob)
        setAudioUrl(objectUrl)
        setHasAudio(true)
      })
      .catch(() => {
        if (!isMounted) return
        if (!capsule.publicAudioUrl) {
          setAudioUrl('')
          setHasAudio(false)
        }
      })

    return () => {
      isMounted = false
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [capsule])

  useEffect(() => {
    if (!capsule) return

    function handleKeydown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeydown)
    return () => window.removeEventListener('keydown', handleKeydown)
  }, [capsule, onClose])

  if (!capsule) return null

  const template = getTemplate(capsule.emotion)

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#22252e]/34 p-4 backdrop-blur-[6px] sm:items-center"
      onClick={onClose}
      role="dialog"
    >
      <div
        className="toy-card w-full max-w-[560px] bg-[#fffaf1] p-5 text-[#22252e]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#706c66]">
              saved capsule
            </p>
            <h3 className="brand-display mt-2 text-4xl font-black leading-none">
              {capsule.cardTitle || template.title}
            </h3>
          </div>
          <button
            aria-label="Close capsule details"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ede8df] text-2xl font-black text-[#22252e]"
            onClick={onClose}
            type="button"
          >
            x
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <span
            className="rounded-full px-3 py-1.5 text-sm font-black text-[#22252e]"
            style={{ background: template.accent }}
          >
            {capsule.emotion}
          </span>
          <span className="rounded-full bg-[#ede8df] px-3 py-1.5 text-sm font-black text-[#706c66]">
            {capsule.locationName}
          </span>
          <span className="rounded-full bg-[#ede8df] px-3 py-1.5 text-sm font-black text-[#706c66]">
            {new Date(capsule.createdAt).toLocaleString()}
          </span>
        </div>

        <div className="mt-5 rounded-[24px] bg-[#f6f1e8] p-4">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#706c66]">
            your words
          </p>
          <p className="mt-2 text-base font-semibold leading-7 text-[#22252e]">{capsule.note}</p>
        </div>

        {hasAudio ? (
          <div className="mt-4 rounded-[24px] bg-[#f6f1e8] p-4">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#706c66]">
              voice capsule
            </p>
            <audio className="mt-3 w-full" controls preload="metadata" src={audioUrl}>
              <track kind="captions" />
            </audio>
          </div>
        ) : null}
      </div>
    </div>
  )
}
