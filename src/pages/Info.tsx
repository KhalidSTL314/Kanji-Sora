import { statusLabel, useApi, type ReviewState } from '../api/kanji'

export function Progress() {
  const { data, error, loading } = useApi<ReviewState[]>('/api/reviews')
  return (
    <>
      <h1>My progress</h1>
      {loading && <p role="status">Loading progress…</p>}
      {error && <p role="alert">{error}</p>}
      {data && <p>{data.length} Kanji studied</p>}
      {data && Object.entries(statusLabel).map(([status, label]) => (
        <p key={status}>{label}: {data.filter((r) => r.status === status).length}</p>
      ))}
    </>
  )
}

export function About() {
  return (
    <>
      <h1>About us</h1>
      <p>Kanji Sora helps you learn and remember Kanji through visual learning and regular review.</p>
      <p>Kanji data comes from <a href="https://www.edrdg.org/wiki/index.php/KANJIDIC_Project">KANJIDIC</a> (EDRDG, CC BY-SA). Example words come from JMdict (EDRDG, CC BY-SA) and sentences from <a href="https://tatoeba.org">Tatoeba</a> (CC BY 2.0 FR).</p>
    </>
  )
}

export function NotFound() {
  return <h1>Page not found</h1>
}
