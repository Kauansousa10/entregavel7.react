import { createContext } from 'react'

export const FavoritesContext = createContext({
  favoritos: [],
  alternarFavorito: () => {},
  ehFavorito: () => false,
  limparFavoritos: () => {},
})
