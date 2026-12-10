import Card from '../components/Card'
import Badge from '../components/Badge'

const tecnologias = ['React', 'Vite', 'React Router', 'Tailwind CSS', 'Context API', 'PokéAPI']

function Sobre() {
  return (
    <section className="mx-auto max-w-xl space-y-4">
      <h2 className="text-2xl font-bold">Sobre o projeto</h2>
      <Card>
        <p className="text-gray-600 dark:text-gray-300">
          Entrega parcial do projeto final de Desenvolvimento de Interfaces Dinâmicas e Reativas.
          A arquitetura separa páginas (<code>pages</code>), componentes reutilizáveis (<code>components</code>),
          lógica de API (<code>services</code>), estado global (<code>contexts</code>) e hooks customizados (<code>hooks</code>).
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tecnologias.map((t) => (
            <Badge key={t} variant="primary">{t}</Badge>
          ))}
        </div>
      </Card>
    </section>
  )
}

export default Sobre
