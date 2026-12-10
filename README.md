# ⚡ Biblioteca UI · Pokédex (Entregável 7 – Entrega Parcial do Projeto Final)

Entrega parcial do projeto final: estrutura de pastas definida, componentes base, React Router com Layout,
Tailwind CSS, serviço de API conectado (PokéAPI), Context API (tema e favoritos) e hooks customizados.

## Como rodar
```bash
npm install
npm run dev
```
Abra `http://localhost:5173`.

## Escopo do projeto
- **Objetivo:** Pokédex web para listar, filtrar e consultar os 151 Pokémon da primeira geração.
- **Páginas:** Home, Pokédex (busca, filtro por tipo e paginação), Favoritos, Detalhes (`/pokemon/:nome`), Sobre e 404.
- **Previsto para o projeto final:** comparação entre Pokémon, deploy, testes e README completo com prints.
- **Tecnologias:** React, Vite, React Router, Tailwind CSS, Context API e PokéAPI.

## Estrutura de pastas
```
src/
  components/  Layout, Header, Footer, Button, Card, Badge, Input, Select, Spinner,
               ErrorMessage, ThemeToggle, FavoriteButton, PokemonCard
  pages/       Home, Pokedex, Favoritos, Detalhes, Sobre, NotFound
  services/    api.js (funções de fetch)
  contexts/    ThemeProvider, FavoritesProvider (e seus contextos)
  hooks/       useFetch, useLocalStorage, useTheme, useFavorites
  App.jsx      rotas
  main.jsx     BrowserRouter + providers
```

## Funcionalidades
- Layout principal com Header responsivo (menu hambúrguer no celular), Footer e `Outlet`
- `NavLink` destacando a rota ativa e contador de favoritos no menu
- Pokédex com busca por nome, filtro por tipo e paginação
- Página de detalhes com habilidades e barras de atributos (rota dinâmica com `useParams`)
- Favoritos com Context API, salvos no `localStorage`
- **Tema claro/escuro** com Context API, também salvo no `localStorage`
- Estados de loading e erro em todas as chamadas de API
- Serviço `api.js` com tratamento de 404 e `response.ok`

## Reflexão
**Qual a importância de separar as páginas (pages) dos componentes reutilizáveis (components) e da lógica de API (services) em um projeto React que está crescendo?**

Separar responsabilidades deixa o projeto mais fácil de entender e manter. As *pages* representam telas
inteiras ligadas a rotas e montam o conteúdo; os *components* são peças reutilizáveis (botão, card, card de
Pokémon) que não dependem de uma tela específica e evitam repetição de código; e os *services* concentram a
comunicação com a API em um só lugar. Assim, se o endereço da API ou o formato dos dados mudar, alteramos
apenas o service, sem mexer nas telas. Também facilita testes, trabalho em equipe e reaproveitamento (o
`PokemonCard`, por exemplo, é usado na Pokédex e nos Favoritos), e evita arquivos gigantes misturando visual,
regras de negócio e requisições.
