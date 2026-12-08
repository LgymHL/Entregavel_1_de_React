import './Header.css'

function Header({ titulo }) {
  return (
    <header className="header">
      <div className="header-conteudo">
        <h1>{titulo}</h1>
        <p>Fundamentos de React e Componentes</p>
      </div>
    </header>
  )
}

export default Header
