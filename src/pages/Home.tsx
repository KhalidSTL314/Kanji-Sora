import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'

function Home() {
  const navigate = useNavigate()
  return (
    <>
      <h1>Kanji Sora</h1>
      <p>🐱 Takumi says: learn a little every day.</p>
      <div className="actions">
        <Button onClick={() => navigate('/review')}>Start practice</Button>
        <Button variant="secondary" onClick={() => navigate('/kanji')}>Browse Kanji</Button>
      </div>
    </>
  )
}

export default Home
