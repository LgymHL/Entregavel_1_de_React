import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import Card from './components/Card/Card.jsx'
import Lista from './components/Lista/Lista.jsx'
import { IconeBlocos, IconeCodigo, IconePacote } from './components/Icones.jsx'

const conceitos = [
  { id: 1, titulo: 'JSX', descricao: 'Sintaxe que mistura HTML e JavaScript para descrever a interface.', Icone: IconeCodigo },
  { id: 2, titulo: 'Componentes', descricao: 'Funções que retornam JSX e podem ser reutilizadas em toda a aplicação.', Icone: IconeBlocos },
  { id: 3, titulo: 'Props', descricao: 'Dados passados do componente pai para o filho, como argumentos de função.', Icone: IconePacote },
]

const tecnologias = ['React', 'Vite', 'JavaScript (ES6+)', 'JSX', 'CSS']

function App() {
  // Regra do elemento raiz único: tudo fica dentro de um Fragment (<> </>)
  return (
    <>
      <Header titulo="Meu Primeiro App React" />

      <main className="main">
        <h2 className="section-title">Conceitos estudados</h2>
        <div className="cards">
          {conceitos.map((conceito) => (
            <Card
              key={conceito.id}
              titulo={conceito.titulo}
              descricao={conceito.descricao}
              Icone={conceito.Icone}
            />
          ))}
        </div>

        <h2 className="section-title">Tecnologias utilizadas</h2>
        <Lista itens={tecnologias} />
      </main>

      <Footer texto="Desenvolvimento de Interfaces Dinâmicas e Reativas · Entregável 1" />
    </>
  )
}

export default App
