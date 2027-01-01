import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import Progress from './pages/Progress'

const stats = (dailyGoal: number) => ({
  activity: {
    totalReviews: 4,
    today: { date: '2027-01-02', reviews: 3, kanji: 2 },
    days: [{ date: '2027-01-01', reviews: 1, kanji: 1 }, { date: '2027-01-02', reviews: 3, kanji: 2 }],
    ratings: { AGAIN: 1, HARD: 0, GOOD: 3, EASY: 0 },
    currentStreak: 2,
    longestStreak: 2,
  },
  dailyGoal,
  mastery: { NEW: 98, LEARNING: 0, REVIEWING: 2, LEARNED: 0 },
  totalKanji: 100,
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test('shows statistics, browses the calendar and saves a goal', async () => {
  let goal = 10
  vi.stubGlobal('fetch', vi.fn((_url: string, init?: RequestInit) => {
    if (init?.method === 'PUT') goal = JSON.parse(init.body as string).dailyGoal
    return Promise.resolve(new Response(JSON.stringify(stats(goal))))
  }))
  render(<Progress />)
  await screen.findByText('Current streak: 2 days')
  screen.getByText('Recalled (Hard, Good or Easy): 75%')
  screen.getByText('2% studied, 0% learned')
  screen.getByRole('img', { name: '2027-01-02: 3 reviews' })
  fireEvent.click(screen.getByRole('button', { name: 'Previous month' }))
  screen.getByText('December 2026')
  fireEvent.change(screen.getByRole('spinbutton'), { target: { value: '2' } })
  fireEvent.click(screen.getByRole('button', { name: 'Save goal' }))
  await screen.findByText('Goal complete for today.')
  await waitFor(() => screen.getByText('Kanji reviewed today (goal 2): 2'))
  screen.getByText('December 2026')
})

test('shows an error when statistics cannot load', async () => {
  vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(new Response('', { status: 500 }))))
  render(<Progress />)
  expect((await screen.findByRole('alert')).textContent).toContain('backend is running')
})
