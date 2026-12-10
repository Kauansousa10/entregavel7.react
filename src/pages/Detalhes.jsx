import { Link, useParams } from 'react-router-dom'
import Card from '../components/Card'
import Button from '../components/Button'
import Badge from '../components/Badge'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'
import FavoriteButton from '../components/FavoriteButton'
import { useFetch } from '../hooks/useFetch'
import { buscarPokemon, imagemPorId, NaoEncontradoError } from '../services/api'

const ROTULOS_STATS = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Atq. Esp.',
  'special-defense': 'Def. Esp.',
  speed: 'Velocidade',
}

function Detalhes() {
  const { nome } = useParams()
  const { data: pokemon, loading, error } = useFetch(() => buscarPokemon(nome), [nome])

  if (loading) return <Spinner />

  if (error) {
    return (
      <div className="space-y-4 text-center">
        <ErrorMessage>
          {error instanceof NaoEncontradoError
            ? 'Pokémon não encontrado.'
            : 'Falha ao carregar os dados. Tente novamente.'}
        </ErrorMessage>
        <Link to="/pokedex">
          <Button variant="secondary">← Voltar para a Pokédex</Button>
        </Link>
      </div>
    )
  }

  // objeto resumido, usado para favoritar
  const resumo = { id: pokemon.id, nome: pokemon.name, imagem: imagemPorId(pokemon.id) }

  return (
    <div className="mx-auto max-w-md space-y-4">
      <Card title={`#${String(pokemon.id).padStart(3, '0')} ${pokemon.name}`}>
        <div className="flex justify-end">
          <FavoriteButton pokemon={resumo} />
        </div>
        <img src={resumo.imagem} alt={pokemon.name} className="mx-auto h-48 w-48 object-contain" />

        <div className="my-3 flex flex-wrap justify-center gap-2">
          {pokemon.types.map((t) => (
            <Badge key={t.type.name} variant="primary">{t.type.name}</Badge>
          ))}
        </div>

        <p className="text-center text-sm text-gray-600 dark:text-gray-300">
          Altura: {pokemon.height / 10} m · Peso: {pokemon.weight / 10} kg
        </p>

        <h3 className="mb-2 mt-4 font-bold">Habilidades</h3>
        <div className="flex flex-wrap gap-2">
          {pokemon.abilities.map((a) => (
            <Badge key={a.ability.name}>{a.ability.name.replace('-', ' ')}</Badge>
          ))}
        </div>

        <h3 className="mb-2 mt-4 font-bold">Atributos base</h3>
        <ul className="space-y-2">
          {pokemon.stats.map((s) => (
            <li key={s.stat.name} className="text-sm">
              <div className="flex justify-between">
                <span>{ROTULOS_STATS[s.stat.name] || s.stat.name}</span>
                <span className="font-semibold">{s.base_stat}</span>
              </div>
              <div className="h-2 rounded-full bg-gray-200 dark:bg-gray-700">
                <div
                  className="h-2 rounded-full bg-indigo-600"
                  style={{ width: `${Math.min(100, (s.base_stat / 255) * 100)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <div className="text-center">
        <Link to="/pokedex">
          <Button variant="secondary">← Voltar para a Pokédex</Button>
        </Link>
      </div>
    </div>
  )
}

export default Detalhes
