import { useState } from 'react'
import { submitReview, useApi, type Kanji, type Rating } from '../api/kanji'
import Button from '../components/Button'

const ratings: [Rating, string][] = [['AGAIN', 'Again'], ['HARD', 'Hard'], ['GOOD', 'Good'], ['EASY', 'Easy']]

function Session({ cards, restart }: { cards: Kanji[]; restart: () => void }) {
  const [queue, setQueue] = useState(cards)
  const [revealed, setRevealed] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(0)
  const card = queue[0]

  async function rate(rating: Rating) {
    setSaving(true)
    setError('')
    try {
      await submitReview(card.id, rating)
      // Forgotten cards come back at the end of this session.
      setQueue(rating === 'AGAIN' ? [...queue.slice(1), card] : queue.slice(1))
      if (rating !== 'AGAIN') setDone(done + 1)
      setRevealed(false)
    } catch {
      setError('Your rating was not saved. Try again.')
    } finally {
      setSaving(false)
    }
  }

  if (!card) {
    return (
      <>
        <p>{done ? `Session complete: ${done} Kanji reviewed.` : 'Nothing to review right now.'}</p>
        <Button onClick={restart}>Check for more cards</Button>
      </>
    )
  }

  return (
    <>
      <p>{queue.length} cards left</p>
      <p lang="ja" className="glyph">{card.character}</p>
      {!revealed && <p>Recall the meaning and reading, then check.</p>}
      {revealed && (
        <>
          <h2>{card.meanings.join(', ')}</h2>
          <p>Onyomi: <span lang="ja">{card.onyomi.join('、') || 'none'}</span></p>
          <p>Kunyomi: <span lang="ja">{card.kunyomi.join('、') || 'none'}</span></p>
        </>
      )}
      {error && <p role="alert">{error}</p>}
      <div className="actions">
        {revealed ? (
          ratings.map(([value, label]) => (
            <Button key={value} disabled={saving} onClick={() => rate(value)}>{label}</Button>
          ))
        ) : (
          <Button onClick={() => setRevealed(true)}>Show answer</Button>
        )}
      </div>
    </>
  )
}

function Review() {
  const { data, error, loading, reload } = useApi<Kanji[]>('/api/reviews/session')
  return (
    <>
      <h1>Flashcards</h1>
      {loading && <p role="status">Loading cards…</p>}
      {error && (
        <>
          <p role="alert">{error}</p>
          <Button onClick={reload}>Try again</Button>
        </>
      )}
      {data && <Session cards={data} restart={reload} />}
    </>
  )
}

export default Review
