import { useEffect, useState } from 'react'

export type Kanji = {
  id: number
  character: string
  strokes: number
  jlpt: number
  meanings: string[]
  onyomi: string[]
  kunyomi: string[]
}

export function useApi<T>(url: string) {
  const [result, setResult] = useState<{ url: string; data?: T; error?: string }>()

  useEffect(() => {
    const controller = new AbortController()
    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(response.status === 404 ? 'Kanji not found.' : 'Could not load Kanji. Check that the backend is running.')
        return response.json() as Promise<T>
      })
      .then((data) => setResult({ url, data }))
      .catch((error: Error) => {
        if (error.name !== 'AbortError') setResult({ url, error: error.message })
      })
    return () => controller.abort()
  }, [url])

  const current = result?.url === url ? result : undefined
  return { data: current?.data, error: current?.error, loading: !current }
}
