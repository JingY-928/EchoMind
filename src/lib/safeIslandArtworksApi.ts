import { apiFetchJson, getApiUrl } from './api'
import { getVisitorId } from './visitor'

export type SafeIslandArtwork = {
  id: string
  visitorId: string
  nickname: string
  imageUrl: string
  mimeType: string
  createdAt: string
}

type SafeIslandArtworkResponse = {
  artwork: SafeIslandArtwork
}

type SafeIslandArtworkListResponse = {
  artworks: SafeIslandArtwork[]
}

function resolveArtworkUrl(artwork: SafeIslandArtwork): SafeIslandArtwork {
  return {
    ...artwork,
    imageUrl: artwork.imageUrl.startsWith('/api/') ? getApiUrl(artwork.imageUrl) : artwork.imageUrl,
  }
}

export async function listSafeIslandArtworks() {
  const response = await apiFetchJson<SafeIslandArtworkListResponse>('/api/public/safe-island-artworks')
  return response.artworks.map(resolveArtworkUrl)
}

export async function uploadSafeIslandArtwork(file: File, nickname?: string) {
  const formData = new FormData()
  formData.append('image', file)
  formData.append('visitorId', getVisitorId())

  if (nickname?.trim()) {
    formData.append('nickname', nickname.trim())
  }

  const response = await apiFetchJson<SafeIslandArtworkResponse>('/api/public/safe-island-artworks', {
    method: 'POST',
    body: formData,
  })

  return resolveArtworkUrl(response.artwork)
}
