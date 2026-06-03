import { Routes, Route, Navigate } from 'react-router-dom'
import MapaPanel from './pages/MapaPanel.tsx'
import BotSimulado from './pages/BotSimulado.tsx'
import AdminPanel from './pages/AdminPanel.tsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MapaPanel />} />
      <Route path="/bot" element={<BotSimulado />} />
      <Route path="/admin" element={<AdminPanel />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}
  
export default App