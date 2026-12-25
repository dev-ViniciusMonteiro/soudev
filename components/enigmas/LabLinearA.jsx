import { labContexto as C, labFracoes as F, labLinearA as L, labNomesLinB as NB } from '@/lib/enigmas-lab'

const pct = (a, b) => `${Math.round((a / b) * 100)}%`
const n = (x) => x.toLocaleString('pt-BR')

// Laboratório: análises próprias no corpus completo de Linear A. Mostra também o que não se confirmou.
export default function LabLinearA() {
  const f = L.formula
  const linB = L.linB.filter((x) => x.vezes > 0)
  return (
    <section id="laboratorio" className="eg-lab-secao">
      <span className="eg-sobretitulo">Laboratório</span>
      <h2>Tentando decifrar: o que os números mostram</h2>
      <p>
        Analisamos por computador as <strong>{n(L.geral.inscricoes)} inscrições</strong> do corpus aberto de Linear A
        (projeto lineara.xyz, baseado na edição de referência GORILA), de {L.geral.sitios} sítios arqueológicos. Nenhum
        computador “lê” uma língua desconhecida sozinho. O que dá para fazer é testar hipóteses com números e separar o que se
        confirma do que é só impressão. Mostramos os acertos e também o que deu errado.
      </p>

      <div className="eg-experimento">
        <h3><span>1</span> A oração dos santuários segue sempre a mesma ordem <em className="eg-ok">Confirmado</em></h3>
        <p>
          Algumas palavras só aparecem em objetos de culto, como mesas de oferenda de pedra deixadas em santuários no topo de
          montanhas. Nenhuma delas aparece nas tábuas de contas. Verificamos a ordem em que elas surgem quando duas ou mais
          estão no mesmo objeto.
        </p>
        <ol className="eg-formula">
          {f.ordem.map((w) => <li key={w}>{w}</li>)}
        </ol>
        <p>
          <strong>Resultado:</strong> em {f.inscricoes} objetos de {f.sitios.length} santuários diferentes ({f.sitios.join(', ')}),
          a ordem acima foi respeitada em <strong>{f.aFavor} de {f.aFavor + f.contra} comparações</strong>. Não houve nenhuma inversão.
          Lugares diferentes, a dezenas de quilômetros de distância, copiavam o mesmo texto na mesma sequência.
        </p>
        <div className="eg-tabela-rolagem">
          <table className="eg-tabela">
            <thead><tr><th>Objeto</th><th>Santuário</th><th>Palavras na ordem em que aparecem</th></tr></thead>
            <tbody>
              {f.sequencias.map((s) => (
                <tr key={s.doc}><td>{s.doc}</td><td>{s.site}</td><td className="eg-mono">{s.s.join(' → ')}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="eg-conclusao">
          <strong>O que isso indica:</strong> é uma <strong>fórmula fixa e recitada</strong>, como uma oração ou dedicatória padrão.
          Uma boa comparação são as fórmulas de dedicação de outras culturas antigas, do tipo “[eu] ofereço a [divindade] …”.
          JA-SA-SA-RA-ME, que muda para A-SA-SA-RA-ME, fica sempre no mesmo lugar da frase, o que reforça a hipótese de ser
          um nome ou título divino. <em>Hipótese, não tradução:</em> a ordem confirmada não revela o significado de cada palavra.
        </p>
      </div>

      <div className="eg-experimento">
        <h3><span>2</span> KU-RO significa “total” <em className="eg-ok">Confirmado em parte</em></h3>
        <p>
          Nas tábuas de contas, KU-RO aparece no fim das listas, seguido de um número. Somamos os itens de cada lista e
          comparamos com o número depois de KU-RO.
        </p>
        <p>
          <strong>Resultado:</strong> das {L.kuro.testados} listas que deu para testar, <strong>{L.kuro.batem} batem exatamente</strong>
          {' '}e outras {L.kuro.proximos} ficam a menos de 5% de diferença. No total, {L.kuro.batem + L.kuro.proximos} de {L.kuro.testados}
          {' '}({pct(L.kuro.batem + L.kuro.proximos, L.kuro.testados)}). Exemplos exatos:{' '}
          {L.kuro.exemplos.map((x) => `${x.doc} (${x.parcelas} itens, total ${x.total})`).join(', ')}.
        </p>
        <p className="eg-conclusao">
          <strong>Por que nem todas batem:</strong> muitas tábuas estão quebradas, e os sinais de frações da Linear A ainda têm
          valores discutidos. Exemplo: na HT9a, a lista soma {L.kuro.naoBatem[0]?.somado} e o total escrito é {L.kuro.naoBatem[0]?.declarado}.
          A diferença é de uma fração. Isso também ajuda a testar quanto vale cada sinal de fração.
        </p>
      </div>

      <div className="eg-experimento">
        <h3><span>3</span> “A-” e “I-” seriam prefixos de gramática <em className="eg-nao">Não confirmado</em></h3>
        <p>
          Existem pares de palavras como KI-RO / A-KI-RO e KU-TA / I-KU-TA, que parecem a mesma palavra com algo na frente.
          Se A- e I- fossem prefixos, esses pares deveriam ser mais comuns do que com qualquer outra sílaba.
        </p>
        <div className="eg-tabela-rolagem">
          <table className="eg-tabela eg-tabela-curta">
            <thead><tr><th>Sílaba no início</th><th>Palavras que começam com ela</th><th>Pares “com e sem” a sílaba</th><th>Taxa</th></tr></thead>
            <tbody>
              {L.prefixo.map((p) => (
                <tr key={p.silaba}><td className="eg-mono">{p.silaba}-</td><td>{p.comoInicio}</td><td>{p.pares}</td><td>{String(p.taxa).replace('.', ',')}%</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="eg-conclusao">
          <strong>Resultado:</strong> SI-, KA- e KI- formam tantos pares quanto I- e A-, ou até mais. Ou seja, esses pares
          podem ser coincidência. Com tão pouco texto, não dá para afirmar que A- e I- sejam prefixos.
        </p>
      </div>

      <div className="eg-experimento">
        <h3><span>4</span> Palavras que também existem na Linear B (grego)</h3>
        <p>
          Algumas palavras aparecem iguais nas duas escritas. Como a Linear B é lida, elas são pontes, principalmente nomes de
          lugares e de pessoas. Exemplo: <strong>PA-I-TO</strong> é Festo, a cidade onde foi achado o famoso disco.
        </p>
        <div className="eg-tabela-rolagem">
          <table className="eg-tabela eg-tabela-curta">
            <thead><tr><th>Palavra</th><th>Vezes na Linear A</th><th>Documentos na Linear B</th></tr></thead>
            <tbody>
              {linB.map((p) => <tr key={p.palavra}><td className="eg-mono">{p.palavra}</td><td>{p.vezes}</td><td>{p.docsLinB}</td></tr>)}
            </tbody>
          </table>
        </div>
      </div>

      <div className="eg-experimento">
        <h3><span>5</span> Por que é tão difícil, em números</h3>
        <ul>
          <li><strong>{n(L.geral.palavras)}</strong> palavras legíveis no corpus inteiro: menos que um capítulo de livro.</li>
          <li><strong>{n(L.hapax)} das {n(L.geral.palavrasDiferentes)}</strong> palavras diferentes ({pct(L.hapax, L.geral.palavrasDiferentes)}) aparecem <strong>uma vez só</strong>. Sem repetição, não há como comparar contextos.</li>
          <li>A maioria das palavras tem {L.tamanho[0][0]} ou {L.tamanho[1][0]} sinais ({pct(L.tamanho[0][1] + L.tamanho[1][1], L.geral.palavras)} do total). São nomes curtos e abreviações de contas.</li>
          <li>As sílabas mais comuns são {L.topSinais.slice(0, 6).map(([s]) => s).join(', ')}, e a vogal A sozinha abre mais palavras do que qualquer outra sílaba.</li>
        </ul>
      </div>

      <div className="eg-experimento">
        <h3><span>6</span> Quanto vale cada sinal de fração <em className="eg-ok">Valores atuais se sustentam</em></h3>
        <p>
          A Linear A tem sinais próprios para frações, que os pesquisadores chamam de J, E, F, K, D, B e outros. Os valores aceitos
          hoje (J = 1/2, E = 1/4, F = 1/8, K = 1/16, D = 1/5, B = 1/3) foram propostos por estudiosos e nunca confirmados por um
          texto bilíngue. Fizemos dois testes.
        </p>
        <p>
          <strong>Teste A, pelas somas do KU-RO: inconclusivo.</strong> Das {L.kuro.testados} listas com total, só {F.listasComFracao} têm
          frações, e a maioria está quebrada. O computador testou milhões de combinações de valores, e nenhuma fez mais listas
          baterem do que os valores atuais. A única lista com fração que fecha certinho (HT104) é compatível com J = 1/2.
        </p>
        <p>
          <strong>Teste B, pelas combinações: confirma os valores.</strong> Quando dois ou mais sinais de fração aparecem juntos, a
          soma precisa ser menor que 1. Senão, o escriba escreveria mais um número inteiro.
        </p>
        <ul>
          <li><strong>{F.somaMenor1} de {F.combinacoesTotal}</strong> combinações encontradas no corpus somam menos de 1 com os valores atuais. As exceções foram {F.excecoes.map((e) => `${e.combinacao} (${e.vezes}×)`).join(' e ')}, que podem ser erros de leitura ou de escriba.</li>
          <li>O sinal D (1/5) aparece repetido <strong>até {F.repeticaoMax.D} vezes</strong> e nunca 5, porque cinco quintos fariam um inteiro. O sinal B (1/3) aparece no máximo {F.repeticaoMax.B} vezes. É exatamente o esperado.</li>
          <li>Em <strong>{F.maiorAntes} de {F.maiorAntes + F.menorAntes}</strong> pares, a fração maior vem antes da menor, como faziam egípcios e romanos.</li>
        </ul>
        <div className="eg-tabela-rolagem">
          <table className="eg-tabela eg-tabela-curta">
            <thead><tr><th>Combinação</th><th>Vezes no corpus</th><th>Soma com os valores atuais</th></tr></thead>
            <tbody>
              {F.top.map((c) => <tr key={c.combinacao}><td className="eg-mono">{c.combinacao}</td><td>{c.vezes}</td><td>{String(c.soma).replace('.', ',')}{c.menorQue1 ? '' : ' (não fecha)'}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className="eg-conclusao">
          <strong>Conclusão:</strong> os valores aceitos passam em quase todos os testes, por um caminho independente do usado pelos
          pesquisadores. Os sinais A e H, ambos chamados de “cerca de 1/6”, continuam sem valor definido, porque aparecem pouco.
        </p>
      </div>

      <div className="eg-experimento">
        <h3><span>7</span> O papel de cada palavra pelo contexto <em className="eg-ok">Padrões claros</em></h3>
        <p>
          Outro caminho é não tentar “ler” a palavra, e sim observar o que ela faz na tábua: se abre o texto, se vem seguida de um
          número ou de um produto (grãos, vinho, azeite, figos, junça, pessoas) e com quantos produtos diferentes aparece. Assim
          separamos as {C.total} palavras que aparecem 3 vezes ou mais em tipos de função.
        </p>
        <div className="eg-tabela-rolagem">
          <table className="eg-tabela">
            <thead><tr><th>Palavra</th><th>Vezes</th><th>Abre a tábua</th><th>Vem antes de número</th><th>Produtos diferentes</th><th>O que vem logo depois</th></tr></thead>
            <tbody>
              {C.termos.map((t) => (
                <tr key={t.palavra}>
                  <td className="eg-mono">{t.palavra}</td><td>{t.vezes}</td><td>{pct(t.inicio * 100, 100)}</td><td>{pct(t.antesNumero * 100, 100)}</td><td>{t.produtos}</td>
                  <td>{Object.entries(t.depois).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}×`).join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul>
          <li><strong>SA-RA₂</strong> vem seguida de um <strong>produto</strong> em 15 de 20 vezes (exemplo: <span className="eg-mono">{C.exemplos['SA-RA₂'][1]}</span>) e aparece com todos os produtos. Funciona como um verbo de operação, do tipo “entregue” ou “concedido”. Isso combina com a hipótese, já publicada por estudiosos, de que venha do acadiano <em>šarāku</em>, “conceder”.</li>
          <li><strong>A-DU</strong> abre a tábua em 80% das vezes e serve para qualquer produto. É um título de operação, não um nome de mercadoria.</li>
          <li><strong>KI-RO</strong> vem seguida de outra palavra em 5 casos, provavelmente um nome, como em “deve: fulano, 10”. Isso combina com o sentido proposto de “débito” ou “o que falta”.</li>
          <li><strong>KU-NI-SU</strong> aparece colada ao símbolo de grãos (<span className="eg-mono">{C.exemplos['KU-NI-SU'][0]}</span>). Isso combina com a hipótese de ser um tipo de trigo, do acadiano <em>kunāšu</em>, “trigo emmer”.</li>
          <li>Palavras como {C.itensLista.slice(0, 6).join(', ')} quase sempre vêm antes de um número e aparecem com poucos produtos. São candidatas a <strong>nomes de pessoas ou de lugares</strong> que recebem ou devem.</li>
        </ul>
        <p className="eg-conclusao">
          <strong>O que isso indica:</strong> dá para montar a “gramática das contas” sem saber a língua. Duas palavras que já tinham
          sido associadas ao acadiano por pesquisadores (SA-RA₂ e KU-NI-SU) se comportam exatamente como o significado proposto
          exige. Isso não prova que a língua seja semítica: palavras de comércio passam de uma língua para outra com facilidade.
        </p>
      </div>

      <div className="eg-experimento">
        <h3><span>8</span> Nomes que passaram para a Linear B <em className="eg-nao">Não confirmado</em></h3>
        <p>
          Algumas palavras existem iguais na Linear A e na Linear B, a escrita grega que veio depois. Se fossem nomes de pessoas ou de
          lugares que continuaram em uso, deveriam aparecer no mesmo tipo de registro nas duas. Na Linear B, a primeira letra do código
          da tábua diz o assunto: A é de pessoas, D de ovelhas, F de alimentos, e assim por diante.
        </p>
        <p>
          <strong>Resultado:</strong> das {NB.comContexto} palavras com contexto nas duas escritas, {NB.combinam} aparecem no mesmo tipo
          de registro ({NB.exemplos.map((e) => e.palavra).join(', ')}). Mas o acaso daria {String(NB.acasoMedia).replace('.', ',')} em média:
          a chance de ser coincidência é de {Math.round(NB.pAcaso * 100)}%. O teste não mostra nada além do acaso.
        </p>
        <div className="eg-tabela-rolagem">
          <table className="eg-tabela eg-tabela-curta">
            <thead><tr><th>Ponte entre as escritas</th><th>Vezes na Linear A</th><th>Tábuas na Linear B</th></tr></thead>
            <tbody>
              {NB.pontes.map((p) => <tr key={p.palavra}><td className="eg-mono">{p.palavra}</td><td>{p.vezesA}</td><td>{p.docsB} ({p.sitiosB.split(' ').map((s) => ({ KN: 'Cnossos', PY: 'Pilos', TH: 'Tebas' })[s] || s).join(', ')})</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className="eg-conclusao">
          <strong>O que fica:</strong> as pontes mais seguras são nomes de lugares de Creta, como PA-I-TO (Festo), SU-KI-RI-TA (Sibrita) e
          SE-TO-I-JA, que os escribas gregos continuaram escrevendo do mesmo jeito. Já o “tipo de registro” não serve para achar pessoas,
          porque nomes aparecem em tábuas de todo assunto.
        </p>
      </div>

      <div className="eg-experimento">
        <h3>Próximos passos do laboratório</h3>
        <ul>
          <li>Descobrir o valor dos sinais A e H (cerca de 1/6) quando novas tábuas forem publicadas.</li>
          <li>Comparar a fórmula dos santuários com fórmulas de dedicação em luvita, hitita e línguas semíticas da mesma época.</li>
          <li>Comparar as palavras com os nomes da Linear B que diferem em um só sinal, para achar variações de grafia de um mesmo nome.</li>
        </ul>
      </div>
    </section>
  )
}
