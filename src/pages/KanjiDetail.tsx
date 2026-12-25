import { Link, useParams } from 'react-router-dom'
import { useApi, type Kanji } from '../api/kanji'

function KanjiDetail() {
  const { id = '' } = useParams()
  const { data, error, loading } = useApi<Kanji>(`/api/kanji/${encodeURIComponent(id)}`)

  return (
    <>
      <Link to="/kanji">Back to collection</Link>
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
        </>
      )}
    </>
  )
}

export default KanjiDetail
