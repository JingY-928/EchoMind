import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { EmotionPill } from '../components/EmotionPill'
import { PageCard } from '../components/PageCard'
import { emotionTags } from '../lib/mockData'
import { getDraft, hasRecordingDraft, saveDraft } from '../lib/capsulesApi'
import type { EmotionTag } from '../types/echo'

export function EmotionPage() {
  const navigate = useNavigate()
  const draft = getDraft()
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionTag | undefined>(draft.emotion)
  const [error, setError] = useState('')

  function selectEmotion(emotion: EmotionTag) {
    setError('')
    setSelectedEmotion(emotion)
    saveDraft({ emotion })
  }

  function handleNext() {
    if (!hasRecordingDraft()) {
      setError('Please record a voice capsule before choosing a mood.')
      return
    }

    if (!selectedEmotion) {
      setError('Pick one mood badge before choosing a place.')
      return
    }

    navigate('/map')
  }

  const hasRecording = hasRecordingDraft()

  return (
    <div className="space-y-5">
      <PageCard className="bg-[#d9cfe8]/72">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-[#22252e]/60">
          sticker mood shelf
        </p>
        <h2 className="brand-display mt-2 text-5xl font-black leading-none text-[#22252e]">
          Pick a tiny feeling.
        </h2>
        <p className="mt-4 text-base font-semibold leading-8 text-[#3f4249]">
          Mood tags work like collectible badges. No long explanation needed. Pick the one that feels closest right now.
        </p>
      </PageCard>

      {!hasRecording ? (
        <PageCard className="bg-[#fffaf1]/82">
          <h3 className="brand-display text-3xl font-black text-[#22252e]">
            Record your capsule first.
          </h3>
          <p className="mt-3 text-sm font-bold leading-6 text-[#706c66]">
            EchoMind needs a voice draft before the feeling badge can be attached.
          </p>
          <Link className="soft-button mt-4 flex bg-[#22252e] text-[#fffaf1]" to="/record">
            Go to recording
          </Link>
        </PageCard>
      ) : null}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {emotionTags.map((emotion) => (
          <EmotionPill
            key={emotion}
            emotion={emotion}
            onClick={() => selectEmotion(emotion)}
            selected={emotion === selectedEmotion}
          />
        ))}
      </div>

      {error ? (
        <p className="rounded-[20px] bg-[#f28a5d]/20 px-4 py-3 text-sm font-bold text-[#22252e]">
          {error}
        </p>
      ) : null}

      <button className="soft-button flex w-full bg-[#f28a5d]" onClick={handleNext} type="button">
        Next: choose a place
      </button>
    </div>
  )
}
