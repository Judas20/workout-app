import Navbar from './components/navbar.jsx'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Workouts from './pages/Workouts.jsx'
import About from './pages/About.jsx'
import './styles/App.css'

function App() {
  

  return (
    <>
    <Navbar />
      <main className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/workouts" element={<Workouts />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </>
  )
}

export default App
