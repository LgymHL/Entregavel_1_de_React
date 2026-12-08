# Entregável 1 – Fundamentos de React e Componentes

Primeira aplicação React criada com **Vite (template React)**, com o boilerplate removido e componentes funcionais organizados em pastas.

## Estrutura

```
src/
├── App.jsx                 # Monta a página com Header, Card, Lista e Footer
├── main.jsx
├── index.css
└── components/
    ├── Header/  Header.jsx + Header.css   # título da página (via props)
    ├── Footer/  Footer.jsx + Footer.css   # texto de rodapé (via props)
    ├── Card/    Card.jsx   + Card.css     # recebe titulo, descricao e icone via props
    └── Lista/   Lista.jsx  + Lista.css    # desafio: recebe um array e renderiza <ul> com .map() e key
```

## O que foi feito

- **Parte 1 – Exercício guiado:** projeto criado com Vite (template React), boilerplate limpo e pasta `src/components` criada.
- **Parte 2 – Mini projeto:** componentes `Header`, `Footer` e `Card` (com props). O `App` importa e renderiza tudo dentro de um Fragment `<> </>`, respeitando a regra do elemento raiz único.
- **Parte 3 – Desafio:** componente `Lista`, que recebe um array de strings via props e renderiza uma `<ul>` usando `.map()` com `key` única em cada `<li>`.

## Como rodar

```bash
npm install
npm run dev
```

## Parte 4 – Reflexão

**Explique a diferença entre a abordagem imperativa (JavaScript puro/manipulação do DOM) e a declarativa (React). Por que o Virtual DOM otimiza a performance?**

Na abordagem **imperativa**, o desenvolvedor diz *como* a tela deve mudar, passo a passo: buscar o elemento com `document.querySelector`, criar um `<li>` com `createElement`, alterar o `textContent`, chamar `appendChild` e assim por diante. Cada mudança nos dados exige que o programador lembre de atualizar manualmente todas as partes do DOM afetadas, o que gera código repetitivo e propenso a erros (a tela fica "dessincronizada" dos dados).

Na abordagem **declarativa** do React, o desenvolvedor descreve *o que* a interface deve mostrar para um determinado estado (`return <ul>{itens.map(...)}</ul>`). Quando os dados mudam, o React se encarrega de descobrir o que precisa ser alterado no DOM. O código fica mais previsível, legível e fácil de manter, porque a interface passa a ser uma função dos dados.

O **Virtual DOM** é uma representação em memória (objetos JavaScript) da árvore de elementos. Mexer no DOM real é caro: cada alteração pode disparar recálculo de estilos, layout e pintura. Quando o estado muda, o React gera uma nova árvore virtual, compara com a anterior (processo chamado *reconciliação* ou *diffing*) e aplica no DOM real **apenas as diferenças mínimas**, agrupando as atualizações. Assim evita-se reconstruir a página inteira e reduz-se o número de operações custosas no navegador. É por isso que a `key` é importante em listas: ela ajuda o React a identificar quais itens mudaram, foram adicionados ou removidos.
