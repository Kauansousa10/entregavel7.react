import { Link } from 'react-router-dom'
import Button from '../components/Button'

function NotFound() {
  return (
    <div className="space-y-4 py-8 text-center">
      <h2 className="text-4xl font-bold">404</h2>
      <p>Página não encontrada. Parece que esse Pokémon fugiu! 🏃</p>
      <Link to="/">
        <Button>Voltar para o início</Button>
      </Link>
    </div>
  )
}

export default NotFound
