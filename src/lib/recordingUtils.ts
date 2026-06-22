export function formatDuration(totalSeconds: number) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds))
  const minutes = Math.floor(safeSeconds / 60)
  const seconds = safeSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export function getSupportedAudioMimeType() {
  if (typeof MediaRecorder === 'undefined') return ''

  const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/mpeg']
  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) ?? ''
}

export function isRecordingLongEnough(seconds: number) {
  return seconds >= 2
}
