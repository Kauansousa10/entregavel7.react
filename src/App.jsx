import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Pokedex from './pages/Pokedex'
import Favoritos from './pages/Favoritos'
import Detalhes from './pages/Detalhes'
import Sobre from './pages/Sobre'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="pokedex" element={<Pokedex />} />
        <Route path="favoritos" element={<Favoritos />} />
        <Route path="pokemon/:nome" element={<Detalhes />} />
        <Route path="sobre" element={<Sobre />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
