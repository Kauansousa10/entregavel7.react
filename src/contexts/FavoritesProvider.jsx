import { FavoritesContext } from './favoritesContext'
import { useLocalStorage } from '../hooks/useLocalStorage'

export function FavoritesProvider({ children }) {
  const [favoritos, setFavoritos] = useLocalStorage('favoritos', [])

  // nunca mutamos o estado: criamos um novo array (filter / spread)
  function alternarFavorito(pokemon) {
    setFavoritos((atual) =>
      atual.some((f) => f.id === pokemon.id)
        ? atual.filter((f) => f.id !== pokemon.id)
        : [...atual, pokemon],
    )
  }

  function ehFavorito(id) {
    return favoritos.some((f) => f.id === id)
  }

  function limparFavoritos() {
    setFavoritos([])
  }

  return (
    <FavoritesContext.Provider value={{ favoritos, alternarFavorito, ehFavorito, limparFavoritos }}>
      {children}
    </FavoritesContext.Provider>
  )
}
