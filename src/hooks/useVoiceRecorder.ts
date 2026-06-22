import { useEffect, useRef, useState } from 'react'
import { getSupportedAudioMimeType } from '../lib/recordingUtils'

type RecorderStatus = 'idle' | 'requesting' | 'recording' | 'stopped' | 'error'

type RecorderState = {
  status: RecorderStatus
  elapsedSeconds: number
  audioBlob: Blob | null
  audioUrl: string | null
  audioMimeType: string
  audioSizeBytes: number
  error: string
  isSupported: boolean
  isSecureContext: boolean
  permissionState: PermissionState | 'unknown'
}

const MAX_RECORDING_SECONDS = 90

async function queryMicrophonePermission() {
  if (typeof navigator === 'undefined' || !navigator.permissions?.query) return 'unknown'

  try {
    const status = await navigator.permissions.query({ name: 'microphone' as PermissionName })
    return status.state
  } catch {
    return 'unknown'
  }
}

export function useVoiceRecorder() {
  const [state, setState] = useState<RecorderState>({
    status: 'idle',
    elapsedSeconds: 0,
    audioBlob: null,
    audioUrl: null,
    audioMimeType: '',
    audioSizeBytes: 0,
    error: '',
    isSecureContext: typeof window !== 'undefined' && window.isSecureContext,
    isSupported:
      typeof window !== 'undefined' &&
      window.isSecureContext &&
      typeof navigator !== 'undefined' &&
      Boolean(navigator.mediaDevices?.getUserMedia) &&
      typeof MediaRecorder !== 'undefined',
    permissionState: 'unknown',
  })

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunksRef = useRef<BlobPart[]>([])
  const timerRef = useRef<number | null>(null)
  const startedAtRef = useRef<number | null>(null)
  const audioUrlRef = useRef<string | null>(null)

  function clearTimer() {
    if (timerRef.current) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  function releaseStream() {
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
  }

  function revokeAudioUrl() {
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current)
      audioUrlRef.current = null
    }
  }

  function resetRecording() {
    if (mediaRecorderRef.current?.state === 'recording') {
      mediaRecorderRef.current.stop()
    }
    clearTimer()
    releaseStream()
    revokeAudioUrl()
    chunksRef.current = []
    startedAtRef.current = null
    setState((current) => ({
      ...current,
      status: 'idle',
      elapsedSeconds: 0,
      audioBlob: null,
      audioUrl: null,
      audioMimeType: '',
      audioSizeBytes: 0,
      error: '',
    }))
  }

  function stopRecording() {
    const recorder = mediaRecorderRef.current
    if (recorder?.state === 'recording') {
      recorder.stop()
    }
  }

  async function startRecording() {
    const permissionState = await queryMicrophonePermission()

    if (!state.isSupported) {
      setState((current) => ({
        ...current,
        status: 'error',
        permissionState,
        error: current.isSecureContext
          ? 'This browser does not support voice recording.'
          : 'Voice recording needs a secure browser context. Use localhost, 127.0.0.1, or HTTPS.',
      }))
      return
    }

    try {
      resetRecording()
      setState((current) => ({ ...current, status: 'requesting', permissionState, error: '' }))

      if (permissionState === 'denied') {
        setState((current) => ({
          ...current,
          status: 'error',
          permissionState,
          error:
            'Microphone access is blocked for this page or preview browser. Allow microphone in site settings, then try again.',
        }))
        return
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const nextPermissionState = await queryMicrophonePermission()
      const mimeType = getSupportedAudioMimeType()
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined)

      streamRef.current = stream
      mediaRecorderRef.current = recorder
      chunksRef.current = []
      startedAtRef.current = Date.now()

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data)
      }

      recorder.onerror = () => {
        clearTimer()
        releaseStream()
        setState((current) => ({
          ...current,
          status: 'error',
          error: 'Recording stopped unexpectedly. Please try again.',
        }))
      }

      recorder.onstop = () => {
        clearTimer()
        releaseStream()

        const seconds = startedAtRef.current
          ? Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000))
          : 0
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || mimeType || 'audio/webm' })
        revokeAudioUrl()
        const audioUrl = URL.createObjectURL(blob)
        audioUrlRef.current = audioUrl

        setState((current) => ({
          ...current,
          status: 'stopped',
          elapsedSeconds: seconds,
          audioBlob: blob,
          audioUrl,
          audioMimeType: blob.type,
          audioSizeBytes: blob.size,
          error: '',
        }))
      }

      recorder.start()
      setState((current) => ({
        ...current,
        status: 'recording',
        elapsedSeconds: 0,
        permissionState: nextPermissionState,
        error: '',
      }))

      timerRef.current = window.setInterval(() => {
        const seconds = startedAtRef.current
          ? Math.floor((Date.now() - startedAtRef.current) / 1000)
          : 0
        setState((current) => ({ ...current, elapsedSeconds: seconds }))
        if (seconds >= MAX_RECORDING_SECONDS) stopRecording()
      }, 250)
    } catch (error) {
      clearTimer()
      releaseStream()
      const nextPermissionState = await queryMicrophonePermission()
      setState((current) => ({
        ...current,
        status: 'error',
        permissionState: nextPermissionState,
        error:
          error instanceof DOMException && error.name === 'NotAllowedError'
            ? nextPermissionState === 'denied'
              ? 'Microphone access is blocked for this page or preview browser. Allow microphone in site settings, then try again.'
              : 'The browser did not open a microphone prompt. This can happen in embedded previews; try opening the app in a normal browser window.'
            : 'Could not start the microphone. Please check your input device.',
      }))
    }
  }

  useEffect(() => {
    queryMicrophonePermission().then((permissionState) => {
      setState((current) => ({ ...current, permissionState }))
    })

    return () => {
      clearTimer()
      releaseStream()
      revokeAudioUrl()
    }
  }, [])

  return {
    ...state,
    maxRecordingSeconds: MAX_RECORDING_SECONDS,
    startRecording,
    stopRecording,
    resetRecording,
  }
}
