import { Link, useLocation, useParams } from 'react-router-dom'
import { statusLabel, useApi, type Kanji, type ReviewState } from '../api/kanji'

function KanjiDetail() {
  const { id = '' } = useParams()
  const { state } = useLocation()
  const { data, error, loading } = useApi<Kanji>(`/api/kanji/${encodeURIComponent(id)}`)
  const all = useApi<Kanji[]>('/api/kanji').data ?? []
  const reviews = useApi<ReviewState[]>('/api/reviews').data
  const review = reviews?.find((r) => r.kanjiId === data?.id)
  const index = all.findIndex((k) => k.id === data?.id)
  const previous = index > 0 ? all[index - 1] : undefined
  const next = index >= 0 ? all[index + 1] : undefined

  return (
    <>
      <Link to={{ pathname: '/kanji', search: state?.search }}>Back to collection</Link>
      {loading && <p role="status">Loading Kanji…</p>}
      {error && <p role="alert">{error}</p>}
      {data && (
        <>
          <h1 lang="ja" className="glyph">{data.character}</h1>
          <h2>{data.meanings.join(', ')}</h2>
          <p>Onyomi: <span lang="ja">{data.onyomi.join('、') || 'none'}</span></p>
          <p>Kunyomi: <span lang="ja">{data.kunyomi.join('、') || 'none'}</span></p>
          <p>Strokes: {data.strokes}</p>
          <p>JLPT N{data.jlpt}</p>
          {reviews && (
            <p>{review ? `${statusLabel[review.status]}, reviewed ${review.reviewCount} times, next review ${new Date(review.dueAt).toLocaleString()}` : 'Not studied yet'}</p>
          )}
          {data.words.length > 0 && (
            <section>
              <h2>Example words and sentences</h2>
              {data.words.map((w) => (
                <article key={w.word}>
                  <h3><span lang="ja">{w.word}（{w.reading}）</span></h3>
                  <p>{w.meaning}</p>
                  <p lang="ja">{w.sentenceJa}</p>
                  <p>{w.sentenceEn}</p>
                </article>
              ))}
            </section>
          )}
          <nav className="actions" aria-label="Kanji profiles">
            {previous && <Link to={`/kanji/${previous.id}`} state={state}>Previous: {previous.character}</Link>}
            {next && <Link to={`/kanji/${next.id}`} state={state}>Next: {next.character}</Link>}
          </nav>
        </>
      )}
    </>
  )
}

export default KanjiDetail
