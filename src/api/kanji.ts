import { useCallback, useEffect, useState } from 'react'

export type Kanji = {
  id: number
  character: string
  strokes: number
  jlpt: number
  meanings: string[]
  onyomi: string[]
  kunyomi: string[]
  words: Word[]
}

export type Word = {
  word: string
  reading: string
  meaning: string
  sentenceJa: string
  sentenceEn: string
}

export type Rating = 'AGAIN' | 'HARD' | 'GOOD' | 'EASY'

export type ReviewState = {
  kanjiId: number
  status: 'LEARNING' | 'REVIEWING' | 'LEARNED'
  intervalDays: number
  dueAt: string
  reviewCount: number
}

export const statusLabel = { LEARNING: 'Learning', REVIEWING: 'Reviewing', LEARNED: 'Learned' }

const failure = 'Could not reach Kanji Sora. Check that the backend is running.'

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init).catch(() => {
    throw new Error(failure)
  })
  if (!response.ok) throw new Error(response.status === 404 ? 'Kanji not found.' : failure)
  return response.json() as Promise<T>
}

export function submitReview(kanjiId: number, rating: Rating) {
  return request<ReviewState>(`/api/reviews/${kanjiId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ rating }),
  })
}

export type Day = { date: string; reviews: number; kanji: number }

export type Stats = {
  activity: {
    totalReviews: number
    today: Day
    days: Day[]
    ratings: Record<Rating, number>
    currentStreak: number
    longestStreak: number
  }
  dailyGoal: number
  mastery: Record<'NEW' | ReviewState['status'], number>
  totalKanji: number
}

export function saveDailyGoal(dailyGoal: number) {
  return request<{ dailyGoal: number }>('/api/stats/goal', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ dailyGoal }),
  })
}

export function useApi<T>(url: string) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<{ key: string; data?: T; error?: string }>()
  const key = `${attempt}:${url}`

  useEffect(() => {
    let active = true
    request<T>(url)
      .then((data) => active && setResult({ key, data }))
      .catch((error: Error) => active && setResult({ key, error: error.message }))
    return () => {
      active = false
    }
  }, [url, key])

  const reload = useCallback(() => setAttempt((n) => n + 1), [])
  const current = result?.key === key ? result : undefined
  return { data: current?.data, error: current?.error, loading: !current, reload }
}
