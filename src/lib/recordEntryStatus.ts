export type RecordEntryStatus = 'idle' | 'recording' | 'processing' | 'completed'

export const RECORD_ENTRY_STATUS_EVENT = 'echomind:record-entry-status'

export function setRecordEntryStatus(status: RecordEntryStatus) {
  window.dispatchEvent(new CustomEvent<RecordEntryStatus>(RECORD_ENTRY_STATUS_EVENT, { detail: status }))
}
