import { labVoynich as V } from '@/lib/enigmas-lab'

const n = (x) => x.toLocaleString('pt-BR')
const d = (x, c = 2) => x.toFixed(c).replace('.', ',')

// Laboratório do Voynich: ele se comporta como língua ou como texto sem sentido?
export default function LabVoynich() {
  const [voy, pt, la, ordemEmb, letrasEmb] = V.tabela
  const g = Object.fromEntries(V.ganho.map((x) => [x.texto, x]))
  const [e1, e2] = V.mesmoEscriba
  return (
    <section id="laboratorio" className="eg-lab-secao">
      <span className="eg-sobretitulo">Laboratório</span>
      <h2>Língua de verdade ou texto sem sentido?</h2>
      <p>
        Usamos a transcrição completa mais recente (ZL, versão de maio de 2025, do site voynich.nu): <strong>{n(V.totalPalavras)} palavras</strong>
        {' '}em {V.paginas} páginas. Comparamos com um texto em português (Os Lusíadas), um em latim (De Bello Gallico, de Júlio César) e
        dois “falsos Voynich”: um com as <strong>letras embaralhadas</strong> e outro com a <strong>ordem das palavras embaralhada</strong>.
        Se o Voynich fosse rabisco sem regra, se pareceria com os falsos.
      </p>

      <div className="eg-tabela-rolagem">
        <table className="eg-tabela">
          <thead><tr><th>Medida</th><th>Voynich</th><th>Português</th><th>Latim</th><th>Letras embaralhadas</th></tr></thead>
          <tbody>
            <tr><td>Lei de Zipf (queda da frequência das palavras; línguas ficam perto de −1)</td><td>{d(voy.zipf)}</td><td>{d(pt.zipf)}</td><td>{d(la.zipf)}</td><td>{d(letrasEmb.zipf)}</td></tr>
            <tr><td>Previsibilidade das letras (bits de surpresa por letra, dada a anterior)</td><td><strong>{d(voy.h2)}</strong></td><td>{d(pt.h2)}</td><td>{d(la.h2)}</td><td>{d(letrasEmb.h2)}</td></tr>
            <tr><td>Tamanho médio das palavras (e variação)</td><td>{d(voy.tamMedio, 1)} (±{d(voy.tamDesvio, 1)})</td><td>{d(pt.tamMedio, 1)} (±{d(pt.tamDesvio, 1)})</td><td>{d(la.tamMedio, 1)} (±{d(la.tamDesvio, 1)})</td><td>{d(letrasEmb.tamMedio, 1)}</td></tr>
            <tr><td>Mesma palavra repetida em seguida</td><td><strong>{d(voy.repeticaoSeguida)}%</strong></td><td>{d(pt.repeticaoSeguida)}%</td><td>{d(la.repeticaoSeguida)}%</td><td>{d(letrasEmb.repeticaoSeguida)}%</td></tr>
            <tr><td>Informação na ordem das palavras (quanto se perde ao embaralhar)</td><td>{d(g.Voynich.ganho, 3)}</td><td>{d(g['Português'].ganho, 3)}</td><td>{d(g.Latim.ganho, 3)}</td><td>—</td></tr>
          </tbody>
        </table>
      </div>

      <div className="eg-experimento">
        <h3><span>1</span> Parece língua em vários testes <em className="eg-ok">Confirmado</em></h3>
        <ul>
          <li>A frequência das palavras cai do mesmo jeito que no português ({d(voy.zipf)} contra {d(pt.zipf)}). Com as letras embaralhadas, isso se perde ({d(letrasEmb.zipf)}).</li>
          <li>A ordem das palavras carrega informação: embaralhar a ordem tira {d(g.Voynich.ganho, 3)} bits por palavra. É menos que no latim ({d(g.Latim.ganho, 3)}) e no português ({d(g['Português'].ganho, 3)}), mas está longe de zero.</li>
        </ul>
      </div>

      <div className="eg-experimento">
        <h3><span>2</span> Mas tem três esquisitices que o português e o latim não têm <em className="eg-nao">Anomalias</em></h3>
        <ul>
          <li><strong>Letras previsíveis demais:</strong> {d(voy.h2)} bits contra {d(pt.h2)} do português. Cada letra praticamente “manda” na próxima, como se as palavras fossem montadas a partir de pedaços fixos.</li>
          <li><strong>Palavras quase todas do mesmo tamanho:</strong> a variação é de ±{d(voy.tamDesvio, 1)} letra, contra ±{d(pt.tamDesvio, 1)} no português e ±{d(la.tamDesvio, 1)} no latim.</li>
          <li><strong>Repete palavras em sequência</strong> {Math.round(voy.repeticaoSeguida / pt.repeticaoSeguida)} vezes mais que o português, e mais do que a própria ordem embaralhada daria ({d(ordemEmb.repeticaoSeguida)}%). É como escrever “o o” ou “casa casa” o tempo todo.</li>
        </ul>
      </div>

      <div className="eg-experimento">
        <h3><span>3</span> O vocabulário muda conforme o assunto do desenho <em className="eg-ok">Confirmado</em></h3>
        <p>
          Se o texto tem significado, cada seção (plantas, banhos, farmácia) deveria ter palavras próprias. Mas aqui havia uma armadilha:
          o livro foi escrito por vários escribas e em duas variantes, chamadas de “línguas” A e B pelo pesquisador Prescott Currier.
          Palavras como <span className="eg-mono">chedy</span> e <span className="eg-mono">qokeedy</span> praticamente só existem na
          variante B ({V.currier.tipicasB[0].B} vezes contra {V.currier.tipicasB[0].A} na A). Então comparamos seções escritas
          pelo <strong>mesmo escriba, na mesma variante</strong>.
        </p>
        <div className="eg-tabela-rolagem">
          <table className="eg-tabela">
            <thead><tr><th>Comparação</th><th>Palavras próprias de uma seção</th><th>Se as páginas fossem trocadas de seção ao acaso (20 sorteios)</th><th>Exemplos</th></tr></thead>
            <tbody>
              {[e1, e2].map((e) => (
                <tr key={e.nome}><td>{e.nome}</td><td><strong>{e.real}</strong></td><td>média {d(e.acasoMedia, 1)}, máximo {e.acasoMax}</td><td className="eg-mono">{e.top.map((t) => `${t.palavra} (${t.secao})`).join(', ')}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="eg-conclusao">
          <strong>O que isso indica:</strong> a mesma mão, escrevendo da mesma forma, usa palavras diferentes nas páginas de remédios
          e nas de plantas, e isso não acontece por acaso. É o comportamento esperado de um texto que <strong>fala de alguma coisa</strong>.
          Ainda é possível que um falsificador muito cuidadoso mudasse o “estilo” a cada seção, mas a explicação mais simples é que o
          texto tem conteúdo.
        </p>
      </div>

      <div className="eg-experimento">
        <h3>Resumo do laboratório</h3>
        <p>
          O Voynich não é um rabisco aleatório: tem a estatística de uma língua e vocabulário ligado ao assunto. Mas as palavras são
          montadas de um jeito rígido, previsível e repetitivo, que não bate com o português e o latim que testamos, escritos letra por letra.
          As hipóteses que melhor combinam com isso são uma <strong>língua escrita num sistema inventado</strong>, em que cada “palavra”
          é uma sílaba ou um código, ou um <strong>código</strong> que troca cada palavra por uma sequência montada com regras fixas.
        </p>
      </div>
    </section>
  )
}
