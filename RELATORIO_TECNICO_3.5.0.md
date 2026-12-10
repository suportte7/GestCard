# GestCard 3.5.0 — relatório técnico

## Base e compromisso de preservação
- Base: arquivos atuais enviados pelo usuário e pacote consolidado anterior.
- Não foi reutilizada a lógica de faturamento da 3.2.25.
- Nenhuma rotina de cálculo de valores, totalização, parcelas, pessoas, pagamentos, IDs ou sincronização foi intencionalmente modificada.
- `dataRef` continua sendo a competência gravada. O ajuste altera somente as datas calculadas de fechamento/vencimento usadas na exibição e nos status.
- Nenhuma migração, regravação ou alteração de registros foi adicionada.

## Correção do ciclo da fatura
O vencimento ocorre no mês seguinte à competência. O mês do fechamento depende da relação entre os dias cadastrados:
- Quando vencimento > fechamento: fechamento e vencimento ficam no mês seguinte à referência. Ex.: NOV/2026, fecha 05/12/2026, vence 13/12/2026.
- Quando vencimento <= fechamento: fechamento fica no mês da referência e vencimento no mês seguinte. Ex.: NOV/2026, fecha 26/11/2026, vence 02/12/2026.

## Interface
- Os painéis recolhíveis do menu Ajustes iniciam fechados.
- Mantidos os quatro modos de visualização: Miniaturas, Lista, Detalhes e Ícones.
- Laboratório removido.
- HTML, version.json e cache do Service Worker alinhados em 3.5.0.

## Testes executados
- Sintaxe dos scripts JavaScript embutidos em `index.html` e do `sw.js`.
- Testes isolados de datas: fechamento 26/vencimento 02; fechamento 05/vencimento 13; fechamento 31/vencimento 10; virada de ano.
- Verificação estática de painéis Ajustes inicialmente fechados e ausência de Laboratório.
- Integridade do ZIP e recursos PWA.

## Limites
Não houve acesso ao banco real, implantação do Google Apps Script, sincronização em nuvem ou aparelho Android para teste integrado. Testes isolados não comprovam integração de produção. Faça backup antes da publicação e não apague a base de dados.
