const BASE_URL = 'https://pokeapi.co/api/v2'
const SPRITES_URL = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'
const TOTAL_GERACAO_1 = 151

export const TIPOS = [
  { valor: 'fire', rotulo: 'Fogo' },
  { valor: 'water', rotulo: 'Água' },
  { valor: 'grass', rotulo: 'Planta' },
  { valor: 'electric', rotulo: 'Elétrico' },
  { valor: 'psychic', rotulo: 'Psíquico' },
  { valor: 'ice', rotulo: 'Gelo' },
  { valor: 'dragon', rotulo: 'Dragão' },
  { valor: 'ghost', rotulo: 'Fantasma' },
  { valor: 'normal', rotulo: 'Normal' },
  { valor: 'fighting', rotulo: 'Lutador' },
  { valor: 'poison', rotulo: 'Veneno' },
  { valor: 'ground', rotulo: 'Terra' },
  { valor: 'flying', rotulo: 'Voador' },
  { valor: 'bug', rotulo: 'Inseto' },
  { valor: 'rock', rotulo: 'Pedra' },
]

export class NaoEncontradoError extends Error {
  constructor(nome) {
    super(`Pokémon "${nome}" não encontrado.`)
    this.name = 'NaoEncontradoError'
  }
}

async function get(caminho) {
  const resposta = await fetch(`${BASE_URL}${caminho}`)
  // fetch NÃO lança erro em 404/500, então checamos resposta.ok
  if (resposta.status === 404) throw new NaoEncontradoError(caminho)
  if (!resposta.ok) throw new Error(`Erro HTTP ${resposta.status}`)
  return resposta.json()
}

export function imagemPorId(id) {
  return `${SPRITES_URL}/other/official-artwork/${id}.png`
}

function idDaUrl(url) {
  return Number(url.split('/').filter(Boolean).pop())
}

function resumir(nome, url) {
  const id = idDaUrl(url)
  return { id, nome, imagem: imagemPorId(id) }
}

export async function listarPokemons(limite = TOTAL_GERACAO_1) {
  const dados = await get(`/pokemon?limit=${limite}`)
  return dados.results.map((p) => resumir(p.name, p.url))
}

export async function listarPorTipo(tipo) {
  const dados = await get(`/type/${tipo}`)
  return dados.pokemon
    .map((item) => resumir(item.pokemon.name, item.pokemon.url))
    .filter((p) => p.id <= TOTAL_GERACAO_1)
    .sort((a, b) => a.id - b.id)
}

export function buscarPokemon(nome) {
  return get(`/pokemon/${encodeURIComponent(String(nome).trim().toLowerCase())}`)
}
