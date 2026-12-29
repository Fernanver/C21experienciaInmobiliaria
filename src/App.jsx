import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/Landing_page.jsx'
import Formulario from './pages/Formulario.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Formulario />} />
        <Route path="/landing" element={<LandingPage />} />
    </Routes>
    </BrowserRouter>
  )
}