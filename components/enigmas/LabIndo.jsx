import { labIndo as I } from '@/lib/enigmas-lab'

const v = (x) => String(x).replace('.', ',')

// Laboratório do Vale do Indo: onde cada sinal fica no texto e quais pares são fixos.
export default function LabIndo() {
  const [jarro] = I.posicoes
  const parTop = I.pares[0]
  return (
    <section id="laboratorio" className="eg-lab-secao">
      <span className="eg-sobretitulo">Laboratório</span>
      <h2>Onde cada sinal fica nos selos</h2>
      <p>
        Usamos {I.textos} selos de Mohenjo-daro, do catálogo de Asko Parpola, digitalizados por Michael Carlson (projeto
        indus-valley-script-corpus, licença MIT). Deixamos de fora os selos com partes quebradas. São <strong>{I.sinais} sinais</strong> de
        {' '}{I.tipos} tipos, com <strong>{v(I.media)} sinais por texto</strong> em média; o maior tem {I.maior}. Os textos foram lidos da direita
        para a esquerda, como os especialistas leem os selos. Para comparar, embaralhamos a ordem dos sinais dentro de cada selo 200 vezes.
      </p>

      <div className="eg-experimento">
        <h3><span>1</span> Alguns sinais só aparecem no fim, outros só no começo <em className="eg-ok">Confirmado</em></h3>
        <div className="eg-tabela-rolagem">
          <table className="eg-tabela">
            <thead><tr><th>Sinal</th><th>Vezes</th><th>No começo</th><th>No fim</th></tr></thead>
            <tbody>
              {I.posicoes.map((p) => (
                <tr key={p.sinal}>
                  <td><span className="eg-mono">{p.sinal}</span> {p.nome}</td>
                  <td>{p.vezes}</td>
                  <td><strong>{p.inicio}</strong> <span className="eg-acaso">(acaso {v(p.inicioAcaso)})</span></td>
                  <td><strong>{p.fim}</strong> <span className="eg-acaso">(acaso {v(p.fimAcaso)})</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="eg-conclusao">
          <strong>O que isso indica:</strong> o <strong>jarro</strong> fecha {jarro.fim} dos {jarro.vezes} textos em que aparece; o acaso daria
          {' '}{v(jarro.fimAcaso)}. Junto com a árvore e a flecha, encerra {I.terminam} dos {I.textos} selos. Já o losango abre os textos e os
          dois tracinhos nunca aparecem nem no começo nem no fim. A escrita tem uma ordem fixa, como uma fórmula do tipo
          “título, nome, cargo”. Sinais postos sem regra não ficariam quase sempre no mesmo lugar. O resultado confirma o que pesquisadores como Iravatham Mahadevan já tinham
          observado no corpus completo.
        </p>
      </div>

      <div className="eg-experimento">
        <h3><span>2</span> Pares de sinais que andam juntos <em className="eg-ok">Confirmado</em></h3>
        <p>
          Contamos os pares de sinais vizinhos que se repetem 3 vezes ou mais: são <strong>{I.paresReais}</strong> pares, contra
          {' '}{v(I.paresAcaso)} com a ordem embaralhada. O mais comum, <span className="eg-mono">{parTop.par}</span> ({parTop.nomes.join(' + ')}),
          aparece {parTop.vezes} vezes, quase sempre abrindo o texto.
        </p>
        <div className="eg-tabela-rolagem">
          <table className="eg-tabela eg-tabela-curta">
            <thead><tr><th>Par (na ordem de leitura)</th><th>Vezes</th></tr></thead>
            <tbody>{I.pares.map((p) => <tr key={p.par}><td><span className="eg-mono">{p.par}</span> <span className="eg-acaso">{p.nomes.filter((n) => !/^P\d/.test(n)).join(' + ')}</span></td><td>{p.vezes}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="eg-conclusao">
          <strong>O que isso indica:</strong> pares fixos se comportam como palavras de dois sinais ou como um sinal mais um complemento.
          Na Linear A e no Rongorongo vimos o mesmo tipo de padrão: os escribas repetiam blocos prontos.
        </p>
      </div>

      <div className="eg-experimento">
        <h3><span>3</span> O limite deste teste</h3>
        <p>
          Estes {I.textos} selos são todos do tipo “unicórnio” e de uma só cidade. Os textos são tão curtos ({v(I.media)} sinais em média) que
          alguns pesquisadores, como Steve Farmer, defendem que nem são escrita, só símbolos de identificação. A ordem fixa que achamos
          não resolve essa briga: um sistema de brasões ou de marcas de cargo também poderia ter ordem. O que ela mostra é que os sinais
          seguem regras, e qualquer proposta de leitura tem que respeitá-las, por exemplo explicar por que o jarro quase sempre fecha o texto.
        </p>
      </div>
    </section>
  )
}
