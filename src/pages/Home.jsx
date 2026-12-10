import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Spinner from '../components/Spinner'
import { useFetch } from '../hooks/useFetch'
import { buscarPokemon, imagemPorId } from '../services/api'

const recursos = [
  { icone: '🔎', titulo: 'Busca e filtros', texto: 'Procure por nome e filtre por tipo.' },
  { icone: '❤️', titulo: 'Favoritos', texto: 'Salve seus Pokémon preferidos no navegador.' },
  { icone: '🌙', titulo: 'Tema escuro', texto: 'Alterne entre claro e escuro, com preferência salva.' },
]

function Home() {
  // Pokémon do dia: sorteado uma única vez por visita à página
  const [idDoDia] = useState(() => Math.floor(Math.random() * 151) + 1)
  const { data: pokemon, loading } = useFetch(() => buscarPokemon(idDoDia), [idDoDia])

  return (
    <div className="space-y-10">
      <section className="space-y-4 text-center">
        <h2 className="text-3xl font-bold md:text-4xl">Bem-vindo à Pokédex!</h2>
        <p className="mx-auto max-w-xl text-gray-600 dark:text-gray-300">
          Explore os 151 Pokémon da primeira geração com dados da PokéAPI.
        </p>
        <Link to="/pokedex">
          <Button>Explorar Pokédex</Button>
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {recursos.map((r) => (
          <Card key={r.titulo} title={`${r.icone} ${r.titulo}`}>
            <p className="text-center text-sm text-gray-600 dark:text-gray-300">{r.texto}</p>
          </Card>
        ))}
      </section>

      <section className="mx-auto max-w-xs space-y-3">
        <h3 className="text-center text-xl font-bold">Pokémon do dia</h3>
        {loading && <Spinner />}
        {pokemon && (
          <Link to={`/pokemon/${pokemon.name}`}>
            <Card title={pokemon.name}>
              <img
                src={imagemPorId(pokemon.id)}
                alt={pokemon.name}
                className="mx-auto h-40 w-40 object-contain"
              />
              <div className="mt-2 flex justify-center gap-2">
                {pokemon.types.map((t) => (
                  <Badge key={t.type.name} variant="primary">{t.type.name}</Badge>
                ))}
              </div>
            </Card>
          </Link>
        )}
      </section>
    </div>
  )
}

export default Home
