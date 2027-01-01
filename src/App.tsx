import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import PageContainer from './components/PageContainer'
import Home from './pages/Home'
import Library from './pages/Library'
import KanjiDetail from './pages/KanjiDetail'
import Review from './pages/Review'
import { About, NotFound } from './pages/Info'
import Progress from './pages/Progress'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <PageContainer>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/kanji" element={<Library />} />
            <Route path="/kanji/:id" element={<KanjiDetail />} />
            <Route path="/review" element={<Review />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageContainer>
      </main>
    </BrowserRouter>
  )
}

export default App
