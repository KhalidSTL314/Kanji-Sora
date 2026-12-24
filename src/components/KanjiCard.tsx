import './KanjiCard.css'
type KanjiCardProps = {
  character: string
  meaning: string
  reading: string
  onClick?: () => void
}

function KanjiCard({
  character,
  meaning,
  reading,
  onClick,
}: KanjiCardProps) {
  return (
    <button className="kanji-card" onClick={onClick} type="button">
      <span className="kanji-card__character">{character}</span>
      <span className="kanji-card__meaning">{meaning}</span>
      <span className="kanji-card__reading">{reading}</span>
    </button>
  )
}

export default KanjiCard
