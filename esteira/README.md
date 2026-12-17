# Esteira soudev

Plataforma local em que agentes pesquisam, planejam, desenvolvem, testam e publicam projetos no site, com você no comando.

```
npm run esteira          # abre http://localhost:4777
npm run esteira:testar   # testa o fluxo inteiro com Claude, GitHub e Vercel falsos (sem custo, uns 5 min)
```

Precisa ficar aberta para agenda e agentes funcionarem. Fechou no meio? Ao abrir, cada cartão continua da etapa em que estava.

| Etapa | Quem | O que faz |
|---|---|---|
| Ideias | Analista (ou você) | Pesquisa mercado, fontes, monetização e marketing |
| Em refinamento | PO | Veredito, story, tarefas e cenários de teste |
| Refinado | **Você** | Aprova, pede ajustes ou descarta |
| Desenvolvimento | Dev | Uma sessão; paralelo só com blocos grandes sem arquivos em comum |
| Em teste | Mesmo agente, como QA | Escreve os testes; erro volta para a mesma sessão |
| Em teste (validador) | Outro agente, só leitura | Abre bugs; o dev corrige e volta para teste |
| Publicação | **Você** e TI | Versão, push, espera a Vercel, repete os testes no ar |
| No ar | TI | Se algo falhar, oferece desfazer a publicação |

## Segurança

- Agentes não têm terminal, não leem `.env` e só escrevem na cópia isolada (`~/.soudev-esteira/trabalho`), nunca nesta pasta.
- Build, testes e git são do servidor (`ti.mjs`). Push sem força, e nada publica sem build, testes e validador aprovados.
- Arquivo apagado, configuração, layout, SEO, currículo, `workers/` ou dependência: para e pergunta.
- O painel só atende neste computador e recusa comandos de outros sites.

## Arquivos

`agentes.mjs` prompts · `fluxo.mjs` etapas e agenda · `ti.mjs` build, testes e publicação · `claude.mjs` chamada do Claude Code · `banco.mjs` estado · `servidor.mjs`, `painel.*` a tela.
Dados, logs e evidências ficam em `~/.soudev-esteira`.
