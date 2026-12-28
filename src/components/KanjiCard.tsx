import './KanjiCard.css'
type KanjiCardProps = {
  character: string
  meaning: string
  reading: string
  onClick?: () => void
  tags?: string
}

function KanjiCard({
  character,
  meaning,
  reading,
  onClick,
  tags,
}: KanjiCardProps) {
  return (
    <button className="kanji-card" onClick={onClick} type="button">
      <span className="kanji-card__character">{character}</span>
      <span className="kanji-card__meaning">{meaning}</span>
      <span className="kanji-card__reading">{reading}</span>
      {tags && <span className="kanji-card__reading">{tags}</span>}
    </button>
  )
}

export default KanjiCard
