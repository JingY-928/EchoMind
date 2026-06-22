const DB_NAME = 'echomind_audio_store'
const DB_VERSION = 1
const STORE_NAME = 'capsuleAudio'

type StoredAudio = {
  capsuleId: string
  blob: Blob
  mimeType: string
  sizeBytes: number
  savedAt: string
}

function openAudioDb() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'capsuleId' })
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function saveCapsuleAudio(capsuleId: string, blob: Blob) {
  const db = await openAudioDb()
  const record: StoredAudio = {
    capsuleId,
    blob,
    mimeType: blob.type,
    sizeBytes: blob.size,
    savedAt: new Date().toISOString(),
  }

  return new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite')
    transaction.objectStore(STORE_NAME).put(record)
    transaction.oncomplete = () => resolve()
    transaction.onerror = () => reject(transaction.error)
  }).finally(() => db.close())
}

export async function getCapsuleAudio(capsuleId: string) {
  const db = await openAudioDb()

  return new Promise<StoredAudio | null>((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly')
    const request = transaction.objectStore(STORE_NAME).get(capsuleId)

    request.onsuccess = () => resolve((request.result as StoredAudio | undefined) ?? null)
    request.onerror = () => reject(request.error)
  }).finally(() => db.close())
}
