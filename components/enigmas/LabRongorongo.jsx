import { labRongorongo as R } from '@/lib/enigmas-lab'

const n = (x) => x.toLocaleString('pt-BR')

// Laboratório do Rongorongo: trechos que se repetem entre tábuas diferentes.
export default function LabRongorongo() {
  const p = R.paralelos
  const [f1, f2] = R.formulas
  return (
    <section id="laboratorio" className="eg-lab-secao">
      <span className="eg-sobretitulo">Laboratório</span>
      <h2>Os trechos que as tábuas copiam umas das outras</h2>
      <p>
        Usamos a transcrição de {R.tabuas} tábuas no catálogo de Thomas Barthel (dados do projeto rongopy, de Jonas Gregorio de Souza):
        {' '}<strong>{n(R.glifos)} glifos</strong> de {R.diferentes} tipos. A pergunta foi simples: existem sequências de glifos que se repetem
        em tábuas diferentes, como uma oração ou um canto copiado? Para comparar, embaralhamos os glifos de cada tábua e repetimos a busca.
        A Grande de Santiago e as duas de São Petersburgo contam como uma só, porque já se sabe que têm quase o mesmo texto.
      </p>

      <div className="eg-experimento">
        <h3><span>1</span> As tábuas compartilham textos inteiros <em className="eg-ok">Confirmado</em></h3>
        <div className="eg-tabela-rolagem">
          <table className="eg-tabela eg-tabela-curta">
            <thead><tr><th>Tamanho do trecho</th><th>Repetidos em tábuas diferentes</th><th>Com glifos embaralhados</th></tr></thead>
            <tbody>
              {Object.entries(p).map(([k, v]) => <tr key={k}><td>{k} glifos</td><td><strong>{v.real}</strong></td><td>{v.acaso.join(', ')}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className="eg-conclusao">
          <strong>O que isso indica:</strong> {p[10].real} trechos de 10 glifos ou mais aparecem em tábuas diferentes, algo que nunca acontece
          por acaso. Os escribas reproduziam textos fixos, o que só faz sentido se os glifos registram um conteúdo, como cantos, orações ou
          genealogias. Um enfeite sem significado não seria copiado com tanta fidelidade.
        </p>
      </div>

      <div className="eg-experimento">
        <h3><span>2</span> Quem copia de quem</h3>
        <div className="eg-tabela-rolagem">
          <table className="eg-tabela">
            <thead><tr><th>Tábuas</th><th>Trechos de 6 glifos em comum</th></tr></thead>
            <tbody>{R.rede.map((r) => <tr key={r.par}><td>{r.par}</td><td>{r.trechos}</td></tr>)}</tbody>
          </table>
        </div>
        <p>
          A tábua de <strong>Londres</strong> repete boa parte da <strong>Pequena de Santiago</strong>: {R.rede[0].trechos} trechos em comum, com
          {' '}{R.pares[0].tam} glifos seguidos idênticos no maior deles. Já as três “cópias” (Grande de Santiago e as duas de São Petersburgo) têm
          o mesmo texto, mas o maior trecho letra por letra igual tem só {R.hpq.hp} a {R.hpq.hq} glifos. As cópias variam em ligaduras e grafias (ou a transcrição as registra de
          forma diferente), então não são idênticas glifo por glifo.
        </p>
      </div>

      <div className="eg-experimento">
        <h3><span>3</span> Uma fórmula presente em cinco textos diferentes <em className="eg-ok">Achado</em></h3>
        <p>
          A sequência <strong className="eg-mono">{f1.trecho}</strong> aparece em <strong>{f1.tabuas} textos diferentes</strong> (7 tábuas, contando as três cópias): {f1.quais.join(', ')}.
          Em três delas vem precedida de 77-34, formando <span className="eg-mono">{R.formulas.find((f) => f.glifos === 7)?.trecho}</span>.
        </p>
        <p>
          Outro trecho, <span className="eg-mono">{f2.trecho}</span>, aparece em {f2.quais.join(', ')} com uma estrutura repetida
          (260-1-4-711 duas vezes seguidas). Repetições assim são típicas de cantos e listas.
        </p>
        <p className="eg-conclusao">
          <strong>O que isso indica:</strong> uma frase curta, usada em textos diferentes, funciona como uma fórmula fixa: uma invocação, um
          refrão ou um título. É o mesmo tipo de padrão que encontramos na oração da Linear A. Descobrir o que ela diz exigiria saber o som
          dos glifos, o que ainda ninguém conseguiu.
        </p>
      </div>
    </section>
  )
}
