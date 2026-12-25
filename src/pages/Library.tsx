import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApi, type Kanji } from '../api/kanji'
import Input from '../components/Input'
import KanjiCard from '../components/KanjiCard'

function Library() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const { data = [], error, loading } = useApi<Kanji[]>('/api/kanji')
  const q = query.trim().toLowerCase()
  const matches = data.filter((k) =>
    [k.character, ...k.meanings, ...k.onyomi, ...k.kunyomi].some((text) => text.toLowerCase().includes(q)),
  )

  return (
    <>
      <h1>Kanji collection</h1>
      <Input type="search" value={query} onChange={setQuery} placeholder="Search by Kanji, meaning or kana" />
      {loading && <p role="status">Loading Kanji…</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && matches.length === 0 && <p>No Kanji match. Try another word.</p>}
      <div className="grid">
        {matches.map((k) => (
          <KanjiCard key={k.id} character={k.character} meaning={k.meanings[0]}
            reading={k.kunyomi[0] ?? k.onyomi[0]} onClick={() => navigate(`/kanji/${k.id}`)} />
        ))}
      </div>
    </>
  )
}

export default Library
