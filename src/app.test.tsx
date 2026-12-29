import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import App from './App'

const day = { id: 1, character: '日', strokes: 4, jlpt: 5, meanings: ['Day'], onyomi: ['にち'], kunyomi: ['ひ'], words: [{ word: '日本', reading: 'にほん', meaning: 'Japan', sentenceJa: '日本です。', sentenceEn: 'It is Japan.' }] }
const meet = { id: 2, character: '会', strokes: 6, jlpt: 4, meanings: ['Meet'], onyomi: ['かい'], kunyomi: ['あ.う'], words: [] }
const reply = (body: unknown, status = 200) => Promise.resolve(new Response(JSON.stringify(body), { status }))
const api = (url: string, init?: RequestInit) => {
  if (init?.method === 'POST') return reply({})
  if (url === '/api/reviews') return reply([])
  if (url === '/api/reviews/session') return reply([day])
  if (url === '/api/kanji/1') return reply(day)
  return reply([day, meet])
}

function open(path: string, handler = api) {
  const fetch = vi.fn(handler)
  vi.stubGlobal('fetch', fetch)
  window.history.pushState({}, '', path)
  render(<App />)
  return fetch
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test('searches, filters and clears', async () => {
  open('/kanji')
  await screen.findByText('2 of 2 Kanji')
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'カイ' } })
  screen.getByText('1 of 2 Kanji')
  fireEvent.click(screen.getByRole('button', { name: 'N5' }))
  screen.getByText('No Kanji match your search and level.')
  fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }))
  screen.getByText('2 of 2 Kanji')
})

test('opens a profile and returns with filters kept', async () => {
  open('/kanji?jlpt=5')
  fireEvent.click(await screen.findByRole('button', { name: /日/ }))
  await screen.findByRole('heading', { name: 'Day' })
  screen.getByText('It is Japan.')
  fireEvent.click(screen.getByRole('link', { name: 'Back to collection' }))
  expect(window.location.search).toBe('?jlpt=5')
})

test('shows API errors', async () => {
  open('/kanji', () => reply({}, 500))
  expect((await screen.findByRole('alert')).textContent).toContain('backend is running')
})

test('completes a review', async () => {
  const fetch = open('/review')
  fireEvent.click(await screen.findByRole('button', { name: 'Show answer' }))
  fireEvent.click(screen.getByRole('button', { name: 'Good' }))
  await screen.findByText('Session complete: 1 Kanji reviewed.')
  expect(fetch).toHaveBeenCalledWith('/api/reviews/1', expect.objectContaining({ body: '{"rating":"GOOD"}' }))
})

test('keeps the card when saving fails', async () => {
  open('/review', (url, init) => (init?.method === 'POST' ? reply({}, 500) : api(url, init)))
  fireEvent.click(await screen.findByRole('button', { name: 'Show answer' }))
  fireEvent.click(screen.getByRole('button', { name: 'Easy' }))
  await screen.findByText('Your rating was not saved. Try again.')
  screen.getByText('日')
})
