import './Card.css'

// O Card recebe seus dados via props (titulo, descricao e o componente de ícone)
function Card({ titulo, descricao, Icone }) {
  return (
    <article className="card">
      {Icone && (
        <span className="card-icone">
          <Icone className="icone" />
        </span>
      )}
      <h3 className="card-titulo">{titulo}</h3>
      <p className="card-descricao">{descricao}</p>
    </article>
  )
}

export default Card
