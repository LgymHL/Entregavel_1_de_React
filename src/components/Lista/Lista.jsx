import './Lista.css'

// Recebe um array de strings via props e renderiza uma <ul> com .map()
function Lista({ itens }) {
  return (
    <ul className="lista">
      {itens.map((item) => (
        // A prop "key" deve ser única entre os irmãos para o React identificar cada item
        <li key={item} className="lista-item">{item}</li>
      ))}
    </ul>
  )
}

export default Lista
