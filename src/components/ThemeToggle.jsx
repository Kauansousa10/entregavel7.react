import { useTheme } from '../hooks/useTheme'
import Button from './Button'

function ThemeToggle() {
  const { tema, alternarTema } = useTheme()
  return (
    <Button variant="secondary" onClick={alternarTema}>
      {tema === 'light' ? '🌙 Escuro' : '☀️ Claro'}
    </Button>
  )
}

export default ThemeToggle
