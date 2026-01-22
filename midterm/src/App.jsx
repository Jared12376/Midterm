import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import OurMission from './pages/OurMission'
import FeaturedTea from './pages/FeaturedTea'
import Locations from './pages/Locations'

function App() {

  return (
    <BrowserRouter>
      <Navbar />
        <Routes>
          <Route path="/our_mission" element={<OurMission/>} />
          <Route path="/featuredtea" element={<FeaturedTea/>} />
          <Route path="/locations" element={<Locations/>} />
        </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App

