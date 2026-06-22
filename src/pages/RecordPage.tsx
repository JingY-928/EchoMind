import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CampusMapPreview } from '../components/CampusMapPreview'
import { EmotionPill } from '../components/EmotionPill'
import { PageCard } from '../components/PageCard'
import { useVoiceRecorder } from '../hooks/useVoiceRecorder'
import { clearDraft, createCapsule, defaultDraft, saveDraft, uploadCapsuleAudio } from '../lib/capsulesApi'
import { saveCapsuleAudio } from '../lib/audioStore'
import { emotionTags, locations } from '../lib/mockData'
import { setRecordEntryStatus } from '../lib/recordEntryStatus'
import { formatDuration, isRecordingLongEnough } from '../lib/recordingUtils'
import type { EmotionTag } from '../types/echo'

type CreateStep = 'record' | 'editText' | 'selectEmotion' | 'selectLocation' | 'generate' | 'completed'

const stepLabels: Record<CreateStep, string> = {
  record: 'Step 1 / Record',
  editText: 'Step 2 / Edit text',
  selectEmotion: 'Step 3 / Choose mood',
  selectLocation: 'Step 4 / Choose place',
  generate: 'Step 5 / Generate card',
  completed: 'Step 6 / Map',
}

export function RecordPage() {
  const navigate = useNavigate()
  const recorder = useVoiceRecorder()
  const [currentStep, setCurrentStep] = useState<CreateStep>('record')
  const [textContent, setTextContent] = useState(defaultDraft.note)
  const [emotionTag, setEmotionTag] = useState<EmotionTag | undefined>()
  const [locationId, setLocationId] = useState<string | undefined>()
  const [isPublic, setIsPublic] = useState(Boolean(defaultDraft.isPublic))
  const [error, setError] = useState('')
  const selectedLocation = useMemo(
    () => locations.find((location) => location.id === locationId),
    [locationId],
  )

  useEffect(() => {
    clearDraft()
  }, [])

  useEffect(() => {
    if (currentStep === 'generate') {
      setRecordEntryStatus('processing')
      return
    }

    if (currentStep === 'completed') {
      setRecordEntryStatus('completed')
      return
    }

    if (recorder.status === 'recording' || recorder.status === 'requesting') {
      setRecordEntryStatus('recording')
      return
    }

    if (recorder.status === 'stopped' || currentStep !== 'record') {
      setRecordEntryStatus('completed')
      return
    }

    setRecordEntryStatus('idle')
  }, [currentStep, recorder.status])

  useEffect(() => () => setRecordEntryStatus('idle'), [])

  useEffect(() => {
    if (recorder.status !== 'stopped' || currentStep !== 'record') return

    saveDraft({
      note: textContent,
      audioDurationSeconds: recorder.elapsedSeconds,
      audioMimeType: recorder.audioMimeType,
      audioSizeBytes: recorder.audioSizeBytes,
      hasLocalAudio: true,
    })
    setCurrentStep('editText')
    setError('')
  }, [
    currentStep,
    recorder.audioMimeType,
    recorder.audioSizeBytes,
    recorder.elapsedSeconds,
    recorder.status,
    textContent,
  ])

  function resetFlow() {
    recorder.resetRecording()
    clearDraft()
    setCurrentStep('record')
    setTextContent(defaultDraft.note)
    setEmotionTag(undefined)
    setLocationId(undefined)
    setIsPublic(Boolean(defaultDraft.isPublic))
    setError('')
  }

  function goToTextStep() {
    if (!recorder.audioBlob && !recorder.audioUrl) {
      setError('Record a voice capsule before editing text.')
      return
    }

    if (!isRecordingLongEnough(recorder.elapsedSeconds)) {
      setError('Please record at least 2 seconds.')
      return
    }

    setCurrentStep('editText')
  }

  function goToEmotionStep() {
    const cleanText = textContent.trim()
    if (!recorder.audioBlob && !recorder.audioUrl) {
      setError('Your voice recording is missing. Please record again.')
      setCurrentStep('record')
      return
    }

    if (!cleanText) {
      setError('Add a short text note before choosing a mood.')
      return
    }

    saveDraft({ note: cleanText })
    setTextContent(cleanText)
    setCurrentStep('selectEmotion')
    setError('')
  }

  function goToLocationStep() {
    if (!emotionTag) {
      setError('Choose one mood before selecting a place.')
      return
    }

    saveDraft({ emotion: emotionTag })
    setCurrentStep('selectLocation')
    setError('')
  }

  async function generateCard() {
    if (!recorder.audioBlob && !recorder.audioUrl) {
      setError('Your voice recording is missing. Please record again.')
      setCurrentStep('record')
      return
    }

    if (!textContent.trim() || !emotionTag || !selectedLocation) {
      setError('Recording, text, mood, and place are all required before generating a card.')
      return
    }

    setCurrentStep('generate')
    setError('')

    try {
      saveDraft({
        note: textContent.trim(),
        emotion: emotionTag,
        locationId: selectedLocation.id,
        isPublic,
        audioDurationSeconds: recorder.elapsedSeconds,
        audioMimeType: recorder.audioMimeType,
        audioSizeBytes: recorder.audioSizeBytes,
        hasLocalAudio: true,
      })
      const capsule = await createCapsule(selectedLocation.id)
      if (recorder.audioBlob) {
        await uploadCapsuleAudio(capsule.id, recorder.audioBlob)
        await saveCapsuleAudio(capsule.id, recorder.audioBlob)
      }
      setRecordEntryStatus('completed')
      setCurrentStep('completed')
      clearDraft()
      navigate('/map', { replace: true })
    } catch (saveError) {
      setCurrentStep('selectLocation')
      setError(saveError instanceof Error ? saveError.message : 'Could not generate the mood card.')
    }
  }

  return (
    <div className="space-y-5">
      <PageCard className="bg-[#e8b7c8]/76">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-[#22252e]/60">
          {stepLabels[currentStep]}
        </p>
        <h2 className="brand-display mt-2 text-5xl font-black leading-none text-[#22252e]">
          Create a capsule.
        </h2>
        <p className="mt-4 text-base font-semibold leading-8 text-[#3f4249]">
          Follow each step in order: record, write, choose a mood, choose a place, then generate the card.
        </p>
      </PageCard>

      {currentStep === 'record' ? (
        <section className="toy-card bg-[#fffaf1] p-6 text-center">
          <div
            className={[
              'mx-auto flex h-40 w-40 items-center justify-center rounded-full shadow-[inset_-18px_-18px_0_rgba(34,37,46,.08)] transition-transform',
              recorder.status === 'recording' ? 'scale-105 bg-[#e78f7a]' : 'bg-[#f28a5d]',
            ].join(' ')}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
              className="h-16 w-16 text-[#22252e]"
              aria-hidden="true"
            >
              <path d="M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3Z" />
              <path d="M18 12a6 6 0 0 1-12 0M12 18v3M8 21h8" />
            </svg>
          </div>
          <p className="brand-display mt-6 text-6xl font-black text-[#22252e]">
            {formatDuration(recorder.elapsedSeconds)}
          </p>
          <p className="mt-2 text-xs font-black uppercase tracking-[0.14em] text-[#706c66]">
            mic permission: {recorder.permissionState}
          </p>

          {recorder.error ? (
            <p className="mt-5 rounded-[20px] bg-[#f28a5d]/20 px-4 py-3 text-sm font-bold text-[#22252e]">
              {recorder.error}
            </p>
          ) : null}

          <div className="mt-6 grid grid-cols-2 gap-3">
            {recorder.status === 'recording' ? (
              <button
                className="soft-button col-span-2 w-full bg-[#22252e] text-[#fffaf1]"
                onClick={recorder.stopRecording}
                type="button"
              >
                Stop recording
              </button>
            ) : (
              <button
                className="soft-button w-full bg-[#22252e] text-[#fffaf1]"
                disabled={recorder.status === 'requesting'}
                onClick={recorder.startRecording}
                type="button"
              >
                {recorder.status === 'requesting' ? 'Opening mic...' : 'Start recording'}
              </button>
            )}
            <button className="soft-button w-full bg-[#d9cfe8] text-[#22252e]" onClick={resetFlow} type="button">
              Reset
            </button>
          </div>

          {recorder.status === 'stopped' ? (
            <button className="soft-button mt-4 w-full bg-[#e8bc52]" onClick={goToTextStep} type="button">
              Continue to text
            </button>
          ) : null}
        </section>
      ) : null}

      {currentStep === 'editText' ? (
        <section className="toy-card bg-[#fffaf1] p-6">
          {recorder.audioUrl ? (
            <audio className="w-full" controls src={recorder.audioUrl}>
              <track kind="captions" />
            </audio>
          ) : null}
          <label className="mt-5 block">
            <span className="text-xs font-black uppercase tracking-[0.16em] text-[#706c66]">
              capsule text
            </span>
            <textarea
              className="mt-3 min-h-36 w-full resize-none rounded-[24px] border border-[#22252e]/10 bg-[#f1eee7] p-4 text-left text-sm font-semibold text-[#22252e] outline-none"
              onChange={(event) => setTextContent(event.target.value)}
              placeholder="Write a tiny note for this capsule..."
              value={textContent}
            />
          </label>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button className="soft-button bg-[#d9cfe8]" onClick={() => setCurrentStep('record')} type="button">
              Back
            </button>
            <button className="soft-button bg-[#f28a5d]" onClick={goToEmotionStep} type="button">
              Next: mood
            </button>
          </div>
        </section>
      ) : null}

      {currentStep === 'selectEmotion' ? (
        <section className="toy-card bg-[#fffaf1] p-5">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#706c66]">
            mood badge
          </p>
          <h3 className="brand-display mt-1 text-3xl font-black text-[#22252e]">
            Choose one feeling.
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {emotionTags.map((emotion) => (
              <EmotionPill
                key={emotion}
                emotion={emotion}
                onClick={() => {
                  setEmotionTag(emotion)
                  setError('')
                }}
                selected={emotionTag === emotion}
              />
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button className="soft-button bg-[#d9cfe8]" onClick={() => setCurrentStep('editText')} type="button">
              Back
            </button>
            <button className="soft-button bg-[#f28a5d]" onClick={goToLocationStep} type="button">
              Next: place
            </button>
          </div>
        </section>
      ) : null}

      {currentStep === 'selectLocation' ? (
        <section className="space-y-4">
          <PageCard className="bg-[#a9c7d8]/72">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#22252e]/64">
              campus shelf
            </p>
            <h3 className="brand-display mt-1 text-3xl font-black text-[#22252e]">
              Choose one place.
            </h3>
            <p className="mt-3 text-sm font-semibold leading-6 text-[#3f4249]">
              Tap one campus point on the map to decide where this capsule will live.
            </p>
          </PageCard>
          <CampusMapPreview
            onSelectLocation={(nextLocationId) => {
              setLocationId(nextLocationId)
              setError('')
            }}
            selectedLocationId={locationId}
            selectionEnabled
          />
          {selectedLocation ? (
            <PageCard className="bg-[#fffaf1]/84">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-[#706c66]">
                    selected place
                  </p>
                  <h4 className="brand-display mt-1 text-3xl font-black text-[#22252e]">
                    {selectedLocation.name}
                  </h4>
                </div>
                <span className="rounded-full bg-[#e8bc52] px-3 py-1 text-xs font-black text-[#22252e]">
                  picked
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold leading-6 text-[#706c66]">{selectedLocation.hint}</p>
            </PageCard>
          ) : (
            <p className="rounded-[20px] bg-[#fffaf1]/82 px-4 py-3 text-sm font-bold text-[#706c66]">
              No place selected yet. Tap one point on the map to continue.
            </p>
          )}
          <PageCard className="bg-[#fffaf1]/84">
            <label className="flex items-start gap-3">
              <input
                checked={isPublic}
                className="mt-1 h-5 w-5 rounded border border-[#22252e]/20 accent-[#f28a5d]"
                onChange={(event) => setIsPublic(event.target.checked)}
                type="checkbox"
              />
              <span>
                <span className="block text-sm font-black uppercase tracking-[0.16em] text-[#22252e]/64">
                  public map
                </span>
                <span className="mt-1 block text-sm font-semibold leading-6 text-[#706c66]">
                  Share this capsule on the public map so other users can see the note and, if upload succeeds, hear the recording.
                </span>
              </span>
            </label>
          </PageCard>
          <div className="grid grid-cols-2 gap-3">
            <button className="soft-button bg-[#d9cfe8]" onClick={() => setCurrentStep('selectEmotion')} type="button">
              Back
            </button>
            <button className="soft-button bg-[#22252e] text-[#fffaf1]" onClick={generateCard} type="button">
              Generate card
            </button>
          </div>
        </section>
      ) : null}

      {currentStep === 'generate' ? (
        <PageCard className="bg-[#e8bc52]/80">
          <h3 className="brand-display text-4xl font-black text-[#22252e]">Generating your card...</h3>
          <p className="mt-3 text-sm font-bold leading-6 text-[#706c66]">
            Echo is saving your voice capsule to the map.
          </p>
        </PageCard>
      ) : null}

      {error ? (
        <p className="rounded-[20px] bg-[#f28a5d]/20 px-4 py-3 text-sm font-bold text-[#22252e]">
          {error}
        </p>
      ) : null}
    </div>
  )
}
