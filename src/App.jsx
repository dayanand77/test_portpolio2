import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'

function App() {
  return (
    <BrowserRouter>
      <div className="app-container" style={{ background: 'var(--color-bg-primary)', minHeight: '100vh' }}>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio/:id" element={<CaseStudy />} />
            {/* 
                Redirecting other paths is optional, but for a true single-page 
                experience, we focus all main content on the root route.
            */}
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
