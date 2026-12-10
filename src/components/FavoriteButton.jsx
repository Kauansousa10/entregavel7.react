import { useFavorites } from '../hooks/useFavorites'

function FavoriteButton({ pokemon }) {
  const { ehFavorito, alternarFavorito } = useFavorites()
  const favorito = ehFavorito(pokemon.id)

  return (
    <button
      type="button"
      onClick={() => alternarFavorito(pokemon)}
      aria-label={favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      className="rounded-full bg-white/90 px-2 py-1 text-xl shadow transition hover:scale-110 dark:bg-gray-700/90"
    >
      {favorito ? '❤️' : '🤍'}
    </button>
  )
}

export default FavoriteButton
