import { apiFetchJson } from './api'

export type TarotAnalysisInput = {
  question: string
  cardTitle: string
  cardExplanation: string
}

export async function analyzeTarotCard(input: TarotAnalysisInput) {
  const data = await apiFetchJson<{ analysis: string }>('/api/public/tarot-analysis', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })

  return data.analysis
}
