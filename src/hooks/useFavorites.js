import { useContext } from 'react'
import { FavoritesContext } from '../contexts/favoritesContext'

export function useFavorites() {
  return useContext(FavoritesContext)
}
