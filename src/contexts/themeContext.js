import { createContext } from 'react'

export const ThemeContext = createContext({ tema: 'light', alternarTema: () => {} })
