
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import KanjiCard from './components/KanjiCard'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<h1>Kanji Sora</h1>} />
    <Route
  path="/kanji"
  element={
    <div style={{ padding: '24px' }}>
      <KanjiCard
        character="水"
        meaning="Water"
        reading="みず"
      />
    </div>
  }
/>
          <Route path="/kanji/:id" element={<h1>Individual Kanji</h1>} />
          <Route path="/review" element={<h1>Flashcards</h1>} />
          <Route path="/progress" element={<h1>My Progress</h1>} />
          <Route path="/about" element={<h1>About Us</h1>} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
