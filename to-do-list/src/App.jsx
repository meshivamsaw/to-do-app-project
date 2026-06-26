import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import About from './pages/About'
import { Routes, Route } from 'react-router-dom'

function App() {

  return (
    <div className="min-h-screen flex flex-col">
  <Header />

  <main className="flex-1">
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
    </Routes>
  </main>

  <Footer />
</div>
  )
}

export default App
