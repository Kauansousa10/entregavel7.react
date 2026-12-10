import { Link } from 'react-router-dom'
import Card from './Card'
import FavoriteButton from './FavoriteButton'

function PokemonCard({ pokemon }) {
  return (
    <div className="relative">
      <Link to={`/pokemon/${pokemon.nome}`}>
        <Card title={pokemon.nome}>
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            #{String(pokemon.id).padStart(3, '0')}
          </p>
          <img
            src={pokemon.imagem}
            alt={pokemon.nome}
            loading="lazy"
            className="mx-auto h-28 w-28 object-contain"
          />
        </Card>
      </Link>
      <div className="absolute right-2 top-2">
        <FavoriteButton pokemon={pokemon} />
      </div>
    </div>
  )
}

export default PokemonCard
