import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import { useFavorites } from '../hooks/useFavorites'

function Header() {
  const [aberto, setAberto] = useState(false)
  const { favoritos } = useFavorites()

  const links = [
    { to: '/', label: 'Home' },
    { to: '/pokedex', label: 'Pokédex' },
    { to: '/favoritos', label: `Favoritos (${favoritos.length})` },
    { to: '/sobre', label: 'Sobre' },
  ]

  return (
    <header className="sticky top-0 z-10 bg-indigo-600 text-white shadow">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <h1 className="text-xl font-bold">⚡ Biblioteca UI · Pokédex</h1>

        <button
          type="button"
          className="rounded-lg px-3 py-1 text-2xl hover:bg-indigo-500 md:hidden"
          onClick={() => setAberto((a) => !a)}
          aria-label="Abrir menu"
        >
          {aberto ? '✕' : '☰'}
        </button>

        <nav
          className={`${aberto ? 'flex' : 'hidden'} w-full flex-col gap-2 md:flex md:w-auto md:flex-row md:items-center`}
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setAberto(false)}
              className={({ isActive }) =>
                `rounded-lg px-3 py-1 font-medium transition ${
                  isActive ? 'bg-white text-indigo-700' : 'hover:bg-indigo-500'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}

export default Header
