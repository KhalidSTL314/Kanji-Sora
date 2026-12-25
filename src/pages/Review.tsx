import { useState } from 'react'
import { useApi, type Kanji } from '../api/kanji'
import Button from '../components/Button'

function Review() {
  const { data, error, loading } = useApi<Kanji[]>('/api/kanji')
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const card = data?.[index]

  function next() {
    setIndex((index + 1) % data!.length)
    setRevealed(false)
  }

  return (
    <>
      <h1>Flashcards</h1>
      {loading && <p role="status">Loading Kanji…</p>}
      {error && <p role="alert">{error}</p>}
      {card && (
        <>
          <p lang="ja" className="glyph">{card.character}</p>
          {revealed && (
            <p>{card.meanings.join(', ')}<br /><span lang="ja">{[...card.onyomi, ...card.kunyomi].join('、')}</span></p>
          )}
          <div className="actions">
            <Button onClick={revealed ? next : () => setRevealed(true)}>{revealed ? 'Next card' : 'Show answer'}</Button>
          </div>
        </>
      )}
    </>
  )
}

export default Review
