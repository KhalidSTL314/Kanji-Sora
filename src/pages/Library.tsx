import { useNavigate, useSearchParams } from 'react-router-dom'
import { statusLabel, useApi, type Kanji, type ReviewState } from '../api/kanji'
import Button from '../components/Button'
import Input from '../components/Input'
import KanjiCard from '../components/KanjiCard'
import { filterKanji } from '../search'

function Library() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const level = params.get('jlpt') ?? ''
  const { data, error, loading, reload } = useApi<Kanji[]>('/api/kanji')
  const reviews = useApi<ReviewState[]>('/api/reviews')
  const statuses = new Map(reviews.data?.map((r) => [r.kanjiId, statusLabel[r.status]]))
  const matches = filterKanji(data ?? [], query, level)

  function update(name: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(name, value)
    else next.delete(name)
    setParams(next, { replace: true })
  }

  return (
    <>
      <h1>Kanji collection</h1>
      <Input type="search" label="Search Kanji" value={query} onChange={(v) => update('q', v)} placeholder="Search by Kanji, meaning or kana" />
      <div className="actions" role="group" aria-label="JLPT level">
        {['', '5', '4'].map((value) => (
          <Button key={value} variant={level === value ? 'primary' : 'secondary'} onClick={() => update('jlpt', value)}>
            {value ? `N${value}` : 'All levels'}
          </Button>
        ))}
      </div>
      {loading && <p role="status">Loading Kanji…</p>}
      {error && (
        <>
          <p role="alert">{error}</p>
          <Button onClick={reload}>Try again</Button>
        </>
      )}
      {reviews.error && !error && <p role="alert">Study statuses could not be loaded.</p>}
      {data && (
        <p role="status">{matches.length} of {data.length} Kanji</p>
      )}
      {data && matches.length === 0 && (
        <>
          <p>No Kanji match your search and level.</p>
          <Button onClick={() => setParams({}, { replace: true })}>Clear filters</Button>
        </>
      )}
      <div className="grid">
        {matches.map((k) => (
          <KanjiCard key={k.id} character={k.character} meaning={k.meanings[0]}
            reading={k.kunyomi[0] ?? k.onyomi[0]}
            tags={[`N${k.jlpt}`, statuses.get(k.id)].filter(Boolean).join(' · ')}
            onClick={() => navigate(`/kanji/${k.id}`, { state: { search: params.toString() } })} />
        ))}
      </div>
    </>
  )
}

export default Library
