import { useState } from 'react'
import Input from '../components/Input'
import Select from '../components/Select'
import Button from '../components/Button'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'
import PokemonCard from '../components/PokemonCard'
import { useFetch } from '../hooks/useFetch'
import { listarPokemons, listarPorTipo, TIPOS } from '../services/api'

const POR_PAGINA = 12

function Pokedex() {
  const [busca, setBusca] = useState('')
  const [tipo, setTipo] = useState('')
  const [pagina, setPagina] = useState(1)

  // refaz a requisição sempre que o tipo mudar
  const { data, loading, error } = useFetch(
    () => (tipo ? listarPorTipo(tipo) : listarPokemons()),
    [tipo],
  )

  const filtrados = (data || []).filter((p) => p.nome.includes(busca.trim().toLowerCase()))
  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA))
  const paginaAtual = Math.min(pagina, totalPaginas)
  const visiveis = filtrados.slice((paginaAtual - 1) * POR_PAGINA, paginaAtual * POR_PAGINA)

  function mudarBusca(e) {
    setBusca(e.target.value)
    setPagina(1)
  }

  function mudarTipo(e) {
    setTipo(e.target.value)
    setPagina(1)
  }

  function limparFiltros() {
    setBusca('')
    setTipo('')
    setPagina(1)
  }

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold">Pokédex</h2>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <Input label="Buscar por nome" value={busca} onChange={mudarBusca} placeholder="ex: char" />
        <Select
          label="Tipo"
          value={tipo}
          onChange={mudarTipo}
          opcoes={TIPOS}
          placeholder="Todos os tipos"
        />
        <Button variant="secondary" onClick={limparFiltros}>Limpar filtros</Button>
      </div>

      {loading && <Spinner />}
      {error && <ErrorMessage>Não foi possível carregar a lista. Tente novamente.</ErrorMessage>}

      {!loading && !error && (
        <>
          <p className="text-sm text-gray-500 dark:text-gray-400">{filtrados.length} Pokémon encontrados</p>

          {visiveis.length === 0 ? (
            <p className="py-8 text-center">😕 Nenhum Pokémon encontrado com esses filtros.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {visiveis.map((p) => (
                <PokemonCard key={p.id} pokemon={p} />
              ))}
            </div>
          )}

          <div className="flex items-center justify-center gap-4">
            <Button
              variant="secondary"
              disabled={paginaAtual === 1}
              onClick={() => setPagina(paginaAtual - 1)}
            >
              ← Anterior
            </Button>
            <span className="text-sm">
              Página {paginaAtual} de {totalPaginas}
            </span>
            <Button
              variant="secondary"
              disabled={paginaAtual === totalPaginas}
              onClick={() => setPagina(paginaAtual + 1)}
            >
              Próxima →
            </Button>
          </div>
        </>
      )}
    </section>
  )
}

export default Pokedex
