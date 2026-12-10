import { useState, useEffect } from 'react'

// Igual ao useState, mas persiste o valor no localStorage
export function useLocalStorage(chave, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const salvo = localStorage.getItem(chave)
      return salvo !== null ? JSON.parse(salvo) : valorInicial
    } catch {
      return valorInicial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(chave, JSON.stringify(valor))
    } catch {
      // sem acesso ao localStorage: ignora
    }
  }, [chave, valor])

  return [valor, setValor]
}
