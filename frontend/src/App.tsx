import { Routes, Route, Navigate } from 'react-router-dom'
import MapaPanel from './pages/MapaPanel.tsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MapaPanel />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default App