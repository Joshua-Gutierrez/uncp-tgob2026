import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.tsx'
import MapaPanel from './pages/MapaPanel.tsx'
import BotSimulado from './pages/BotSimulado.tsx'
import AdminPanel from './pages/AdminPanel.tsx'
import LandingPage from './pages/LandingPage.tsx'
import Orientacion from './pages/Orientacion.tsx'
import Directorio from './pages/Directorio.tsx'
import Seguimietno from './pages/Seguimiento.tsx'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"      element={<LandingPage />} />
        <Route path="/mapa"  element={<MapaPanel />} />
        <Route path="/bot"   element={<BotSimulado />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/orientacion" element={<Orientacion />} />
        <Route path="/directorio" element={<Directorio />} />
        <Route path="/seguimiento" element={<Seguimietno />} />
        <Route path="*"      element={<Navigate to="/" />} />
      </Routes>
    </>
  )
}
  
export default App