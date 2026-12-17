# GestCard — Relatório técnico consolidado

**Versão do pacote:** 3.5.9  
**Data:** 16/12/2026  
**Escopo deste documento:** histórico técnico consolidado das evoluções documentadas até a versão 3.5.9.

## 1. Estado atual da versão 3.5.9

### 1.1 Demonstrativo de quitação e memória de cálculo dos acordos

- O resumo continua consolidando os acordos por operação.
- A memória detalhada discrimina cada parcela de acordo ainda em aberto.
- Para cada parcela, apresenta parcela, vencimento, início dos juros (fim da carência), primeiro acréscimo, dias de atraso, dias decorridos após o início dos juros, taxa/modalidade aplicada, carência, ciclos completos, juros acumulados e total atualizado.
- O cálculo reutiliza a função existente `jurosEmprestimo`, respeitando a configuração cadastrada e a data-base selecionada no demonstrativo. Não foi introduzida uma fórmula alternativa nem uma taxa presumida.
- Acordos sem regra de juros cadastrada são identificados como “Sem regra de juros cadastrada”.
- Parcelas marcadas como pagas são excluídas do saldo pendente.
- Recebimentos vinculados à quitação de acordo (`acordoPagoId`) não são abatidos novamente como crédito geral.

### 1.2 Ações do Extrato

- WhatsApp, Fatura A4, Ticket e Quitação são apresentados como cartões de ação com ícone, título e descrição curta.
- A disposição é responsiva: quatro colunas em telas amplas e duas colunas em telas estreitas.
- Os manipuladores/ações originais dos botões foram mantidos.

## 2. Evolução funcional consolidada

### 2.1 Relatórios de quitação — versões 3.5.5 e 3.5.6

- Inclusão do demonstrativo de quitação no Extrato.
- Seleção por pessoa, todos os cartões, cartão específico ou operação.
- Possibilidade de selecionar múltiplos cartões e múltiplas operações, com intervalo de competências De/Até.
- Parcelamentos e acordos consolidados por operação; compras avulsas individualizadas; assinaturas limitadas ao período/data-base aplicável.
- O relatório é informativo: não executa baixa ou quitação e não altera registros.

### 2.2 Créditos de recebimentos — versão 3.5.7

- No modo total, o intervalo é identificado automaticamente pela menor e maior competência (`dataRef`) dos lançamentos da pessoa.
- No modo parcial, permanecem disponíveis o intervalo e os filtros escolhidos.
- Opção para incluir recebimentos como crédito, marcada por padrão.
- O demonstrativo separa obrigações brutas, recebimentos considerados e saldo após créditos.
- Recebimentos associados à quitação de acordo (`acordoPagoId`) são excluídos do crédito agregado para evitar dupla contabilização.

### 2.3 Juros dos acordos — versão 3.5.8

- Cálculo das parcelas de acordo em aberto até a data-base do relatório, respeitando vencimento, competência original quando existente, prazo sem juros, ciclo e modalidade de acréscimo.
- Apresentação separada de principal, juros, total atualizado, recebimentos e saldo.
- Regras incompletas/inválidas não devem ser convertidas silenciosamente em juros zero; acordos sem regra cadastrada são sinalizados.
- Recebimentos posteriores à data-base não são considerados; recebimentos vinculados à quitação de acordo não são contados novamente.
- Na seleção parcial, filtros de cartão e operação são combinados quando ambos são selecionados.
- Ações do Extrato reorganizadas em grade responsiva.

### 2.4 Memória por parcela e cartões de ação — versão 3.5.9

- Detalhamento da memória de cálculo por parcela em aberto, incluindo início e primeiro acréscimo dos juros, dias, taxa, carência, ciclos, juros e total.
- Cartões de ação do Extrato com hierarquia visual e grade responsiva.

## 3. Histórico anterior consolidado

O histórico abaixo registra as principais alterações que constam na documentação de versões anteriores e no histórico de publicação:

- **3.5.4:** reorganização dos filtros de Categoria e Pessoa na Central de Inteligência; ampliação dos temas visuais para 30, preservando IDs e lógica de análise.
- **3.5.3:** correção da apresentação das faixas de categoria no menu Ajustes conforme o modo de visualização; item ADMIN no final e controle de acesso preservado.
- **3.5.2:** ajustes de altura dos cards do Calendário, apresentação dos modos de Ajustes e posição/ícone do item ADMIN, mantendo permissões e funções.
- **3.5.1:** padronização dos cards do Calendário com a Visão, destaque dos botões POR PESSOA/POR CARTÃO e compactação da barra de modos de Ajustes.
- **3.5.0:** correção do ciclo de fechamento/vencimento de cartões, inclusive vencimentos no início do mês; Ajustes recolhido por padrão; remoção do Laboratório de Faturas. Preservação de `dataRef` e valores.
- **3.2.24:** melhorias experimentais do Laboratório e modos de visualização do menu Ajustes.
- **3.2.23:** correção da atualização do Laboratório ao abrir após carregar o perfil, mantendo a simulação isolada.
- **3.2.22:** Laboratório comparativo ATUAL × TESTE, com simulação isolada dos dados oficiais.
- **3.2.20:** inclusão do Laboratório de Faturas para simulação sem persistência/sincronização.
- **3.2.19:** navegação mensal e período personalizado na Central de Inteligência; filtros de categoria e pessoa preservados.
- **3.2.18:** reorganização dos seletores de mês da Visão e do Extrato, com estados independentes.
- **3.2.17:** exibição explícita de mês/ano no seletor da Visão.
- **3.2.16:** ajustes nos seletores, filtros de cartão, faixa de cartões do Extrato e compactação da Visão.
- **3.2.15:** ajustes de seletores e filtros de cartão, mantendo o Calendário independente desses filtros.
- **3.2.14:** restauração da base estável 3.2.12 após regressão nos filtros da 3.2.13.
- **3.2.12:** Calendário alinhado à competência `dataRef` para despesas e à regra documentada para recebimentos; grade, lista mensal e detalhe do dia usam o mesmo filtro.

Para o registro resumido por publicação, consultar também o `version.json`, que mantém as notas das versões em ordem cronológica inversa.

## 4. Preservação de dados e limites de escopo

As evoluções de relatório descritas neste documento são voltadas à interface e à apresentação demonstrativa. A geração do demonstrativo não efetiva quitação, não marca parcelas como pagas e não grava alterações em pessoas, cartões, compras, lançamentos, faturas, parcelas, acordos, recebimentos ou status.

O campo de competência/referência (`dataRef`) representa o período de referência do registro/fatura conforme a regra do aplicativo. A data-base escolhida no relatório é um parâmetro de cálculo/apresentação e não deve ser confundida com a competência nem usada para reescrever os dados de origem.

Este pacote de front-end não substitui nem atualiza o backend ou o banco remoto. Configurações locais/de ambiente, como `config.json`, devem ser preservadas na publicação.

## 5. Verificações registradas para a versão 3.5.9

- Extração e conferência da estrutura do pacote completo.
- Sintaxe dos três blocos JavaScript inline do `index.html` validada com `node --check`.
- Sintaxe do `sw.js` validada com `node --check`.
- `version.json` e `manifest.json` validados como JSON.
- Teste isolado da função existente `jurosEmprestimo`: principal de R$ 1.000,00, vencimento em 14/08/2026, carência de 30 dias, juros fixos de R$ 30,00 por ciclo de 7 dias e data-base em 08/11/2026. Resultado: início dos juros em 14/09/2026, sete ciclos completos e R$ 210,00 de juros acumulados.
- Teste percentual antes do primeiro ciclo completo retornou R$ 0,00 de juros, conforme a regra de ciclo completo.
- Integridade do ZIP conferida com teste de arquivo compactado.

## 6. Limitações e validação operacional

Não foi realizado teste visual em navegador nem teste integrado conectado ao banco remoto real nesta sessão. Também não foi possível conferir as condições de um acordo real específico do ambiente do usuário. Antes de usar o demonstrativo como documento final de cobrança ou conferência formal, deve-se comparar uma operação conhecida com os dados e as condições cadastradas no ambiente real.

## 7. Política de manutenção desta documentação

Este é o relatório técnico único e cumulativo do GestCard. Nas próximas versões, o conteúdo será revisado e atualizado neste mesmo arquivo: informações obsoletas serão corrigidas, novas alterações serão incorporadas às seções apropriadas e o histórico será preservado sem criar um relatório separado para cada versão.
