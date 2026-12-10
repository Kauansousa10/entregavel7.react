import { useEffect } from 'react'
import { ThemeContext } from './themeContext'
import { useLocalStorage } from '../hooks/useLocalStorage'

export function ThemeProvider({ children }) {
  // preferência salva no localStorage
  const [tema, setTema] = useLocalStorage('tema', 'light')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'dark')
  }, [tema])

  function alternarTema() {
    setTema((atual) => (atual === 'light' ? 'dark' : 'light'))
  }

  return <ThemeContext.Provider value={{ tema, alternarTema }}>{children}</ThemeContext.Provider>
}
