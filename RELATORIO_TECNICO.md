# GestCard — Relatório técnico de manutenção

**Versão identificada no aplicativo:** 3.6.1  
**Organização entregue:** arquivo único `index.html`.

## 1. Estrutura de publicação

O aplicativo é mantido em um único `index.html`, que contém a estrutura HTML,
os blocos CSS e os scripts JavaScript. Os únicos arquivos externos deste pacote
são recursos auxiliares de PWA/documentação (manifesto, Service Worker,
metadados de versão e ícones). Não há dependência de arquivos `app.css` ou
`app.js` separados.

## 2. Mapa de leitura do arquivo único

1. **Head e metadados:** título, fontes, ícones, manifesto e estilos.
2. **CSS base:** temas, variáveis, componentes, formulários, telas e layout.
3. **CSS complementar:** correções e refinamentos por área. A ordem da cascata
   é intencional; não reordenar nem consolidar sem teste visual.
4. **HTML do body:** estrutura de telas, painéis, modais, campos e botões.
5. **Script principal:** configuração, migrações, estado global, modelo de dados,
   persistência, autenticação, backup, sincronização, cálculos e eventos.
6. **Scripts complementares:** análises, impressão/exportação e extensões.

O `index.html` contém um índice de manutenção no início do script principal.
Os comentários de abertura identificam os blocos CSS. Use a busca do editor
para localizar IDs, nomes de funções e identificadores de componentes.

## 3. Dependências e compatibilidade

- O HTML utiliza chamadas globais por atributos inline, como `onclick` e
  `onchange`.
- Scripts complementares podem consumir funções e estados declarados no
  script principal.
- Estados compartilhados (incluindo `ROOT`, `db` e `currentUser`) não devem
  ser renomeados ou encapsulados sem rastrear todos os consumidores.
- Chaves de `localStorage`, schema, formatos de registros e migrações são
  contratos de compatibilidade com os dados existentes.
- O sincronizador depende da ordem e do formato atual de leitura, envio,
  comparação, mesclagem e persistência.
- CSS adicional depende da cascata e da ordem atual dos blocos `<style>`.

## 4. Organização aplicada

- Mantido HTML, CSS e JavaScript no mesmo `index.html`.
- Incluído guia de navegação e manutenção no próprio arquivo.
- Complementado o índice do script principal com orientação para rastrear
  telas, botões, dados, sincronização, cálculos e modais.
- Identificados os blocos CSS sem mover ou reordenar suas regras.
- Documentação reescrita para explicar a estrutura atual, sem criar arquivos
  separados de código nem exigir publicação de três partes.
- Atualizado o identificador interno do cache do Service Worker para que a
  hospedagem reconheça o pacote atualizado. O identificador funcional do app
  permanece o que consta em `APP_VERSION` e `version.json`.

## 5. Limites e garantias desta organização

A intervenção no `index.html` foi limitada à inclusão de comentários HTML e
comentários JavaScript de manutenção. Os conteúdos executáveis dos blocos
JavaScript e as regras CSS existentes foram preservados byte a byte na
extração original; nenhuma função foi movida, renomeada ou reescrita. Não foi
realizada alteração intencional em cálculos, dados, permissões, faturas,
pessoas, cartões, lançamentos, anexos ou sincronização.

## 6. Procedimento recomendado para manutenção futura

1. Fazer backup JSON e cópia do `config.json`.
2. Localizar a tela/ID/função e mapear todos os usos.
3. Identificar se a alteração apenas exibe informação ou grava dados.
4. Fazer uma mudança pequena e documentar objetivo, entradas, saídas e efeitos.
5. Validar sintaxe de todos os scripts inline.
6. Testar a tela afetada em desktop e celular.
7. Testar persistência, backup/restauração e sincronização quando aplicável.
8. Comparar dados antes/depois para confirmar que nenhum registro foi alterado.

## 7. Testes realizados neste pacote

- Comparação dos blocos JavaScript com o arquivo-base para confirmar que o
  conteúdo executável foi preservado.
- Comparação dos blocos CSS para confirmar que as regras foram preservadas.
- Validação sintática dos scripts inline e do Service Worker.
- Validação de `manifest.json` e `version.json`.
- Verificação de referências locais e integridade do ZIP.

**Limitação:** não foi realizado teste visual em navegador, teste em aparelho
real nem teste integrado com backend remoto. Esses testes devem ocorrer antes
da publicação em produção.
