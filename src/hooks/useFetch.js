import { useState, useEffect } from 'react'

// Executa uma função assíncrona e devolve { data, loading, error }
export function useFetch(funcao, dependencias = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelado = false
    setLoading(true)
    setError(null)

    funcao()
      .then((resultado) => {
        if (!cancelado) setData(resultado)
      })
      .catch((erro) => {
        if (!cancelado) setError(erro)
      })
      .finally(() => {
        if (!cancelado) setLoading(false)
      })

    // cleanup: evita atualizar estado de um componente que já saiu da tela
    return () => {
      cancelado = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencias)

  return { data, loading, error }
}
