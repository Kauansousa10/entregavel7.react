import { Link } from 'react-router-dom'
import Button from '../components/Button'
import PokemonCard from '../components/PokemonCard'
import { useFavorites } from '../hooks/useFavorites'

function Favoritos() {
  const { favoritos, limparFavoritos } = useFavorites()

  if (favoritos.length === 0) {
    return (
      <div className="space-y-4 py-8 text-center">
        <p className="text-lg">Você ainda não tem favoritos. 🤍</p>
        <Link to="/pokedex">
          <Button>Ir para a Pokédex</Button>
        </Link>
      </div>
    )
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">Meus favoritos ({favoritos.length})</h2>
        <Button variant="danger" onClick={limparFavoritos}>Limpar todos</Button>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {favoritos.map((p) => (
          <PokemonCard key={p.id} pokemon={p} />
        ))}
      </div>
    </section>
  )
}

export default Favoritos
