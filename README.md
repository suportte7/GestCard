# GestCard

**Aplicativo de gestão e acompanhamento financeiro de cartões, compras, recebimentos e acordos.**

[![Versão](https://img.shields.io/badge/versão-3.5.3-176B57)](#histórico-de-versões)
[![PWA](https://img.shields.io/badge/formato-PWA-5B6BCB)](#instalação-e-atualização)
[![Idioma](https://img.shields.io/badge/idioma-Português--BR-16845B)](#)

O GestCard reúne em um só lugar os cadastros de pessoas e cartões, lançamentos de compras e despesas, recebimentos, acordos, faturas e ferramentas de acompanhamento financeiro. O aplicativo possui interface responsiva e pode ser utilizado como aplicação web instalável (PWA), conforme o suporte do navegador e a configuração de hospedagem.

> **Versão documentada:** 3.5.3  
> **Atenção:** este README descreve o aplicativo web e os recursos identificados no pacote 3.5.3. O serviço remoto/Google Apps Script, a planilha ou base central e as configurações de hospedagem são componentes separados. A publicação dos arquivos do front-end não atualiza automaticamente esses componentes.

---

## Índice

- [Principais recursos](#principais-recursos)
- [Áreas do aplicativo](#áreas-do-aplicativo)
- [Regras de cartões e faturas](#regras-de-cartões-e-faturas)
- [Menu Ajustes e administração](#menu-ajustes-e-administração)
- [Dados, backup e sincronização](#dados-backup-e-sincronização)
- [Instalação e atualização](#instalação-e-atualização)
- [Cuidados antes de atualizar](#cuidados-antes-de-atualizar)
- [Limites e segurança](#limites-e-segurança)
- [Histórico de versões](#histórico-de-versões)

---

## Principais recursos

- **Pessoas:** cadastro e gerenciamento dos participantes relacionados aos lançamentos.
- **Cartões:** cadastro e configuração dos cartões, incluindo dias de fechamento e vencimento.
- **Compras e despesas:** registro de compras, despesas e respectivos detalhes.
- **Divisão por pessoas:** associação e distribuição dos lançamentos entre as pessoas cadastradas.
- **Recebimentos:** registro de valores recebidos e abatimentos.
- **Acordos e parcelamentos:** registro e acompanhamento de acordos, parcelas e pagamentos.
- **Visão Geral:** indicadores e consultas financeiras com navegação por período, visão por pessoa e por cartão.
- **Calendário:** acompanhamento dos eventos e movimentações por período.
- **Extrato:** consulta e filtragem dos lançamentos, com ações de compartilhamento e exportação.
- **Central de Inteligência:** painéis de análise e acompanhamento dos dados disponíveis.
- **Calculadora Rápida:** apoio para cálculos durante os lançamentos.
- **Relatórios:** exportações em CSV, Excel (XLSX) e PDF, conforme a opção disponível na tela.
- **Ticket e WhatsApp:** recursos de apresentação/compartilhamento de informações do extrato.
- **Backup e restauração:** exportação e importação de dados em JSON, além das ferramentas de backup disponíveis na configuração.
- **Diagnóstico:** verificações locais para ajudar a identificar condições do aplicativo e do armazenamento.

A disponibilidade de operações de nuvem depende da configuração do serviço remoto e da conectividade.

## Áreas do aplicativo

### Visão Geral

Apresenta indicadores e resumos do período selecionado. Permite navegar entre meses, configurar um período personalizado e alternar a análise **Por Pessoa** ou **Por Cartão**.

Os indicadores são instrumentos de acompanhamento dos registros existentes. Para conferências financeiras, consulte também os lançamentos, recebimentos, pagamentos, abatimentos e acordos correspondentes.

### Calendário

Organiza visualmente as movimentações por período. A referência financeira (`dataRef`) é utilizada pelos controles de competência do aplicativo; a exibição no calendário segue a regra implementada na versão publicada.

### Extrato

Centraliza a consulta dos registros e oferece filtros de período, pessoa, cartão e busca, conforme os controles disponíveis. Entre as ações existentes estão:

- compartilhamento por WhatsApp;
- geração de Ticket;
- demonstrativo Fatura A4;
- análise dos dados;
- exportações.

A Fatura A4 utiliza os filtros ativos do Extrato. Confira o período, as pessoas e os cartões selecionados antes de gerar o documento.

### Ajustes

Reúne ferramentas de configuração, segurança, manutenção, relatórios e administração. Os painéis de ferramentas iniciam recolhidos para reduzir a rolagem e facilitar a navegação.

## Regras de cartões e faturas

O GestCard utiliza os dias de fechamento e vencimento cadastrados em cada cartão para organizar o ciclo das faturas.

A competência/mês de referência dos lançamentos é um dado financeiro importante e não deve ser confundido com a data de fechamento ou com a data de vencimento exibida para a fatura.

Na versão **3.5.0**, foi corrigida a apresentação do ciclo para cartões cujo vencimento ocorre no início do mês. Exemplos de referência da regra:

- cartão com fechamento no dia 26 e vencimento no dia 2: a fatura pode fechar em 26/11 e vencer em 02/12;
- cartão com fechamento no dia 5 e vencimento no dia 13: para a referência NOV/26, o ciclo correspondente pode fechar em 05/12 e vencer em 13/12.

A correção trata do cálculo/apresentação do ciclo da fatura. **Não se deve alterar manualmente a competência (`dataRef`) ou os valores dos lançamentos para tentar corrigir uma data exibida.** Em caso de divergência, confira primeiro a configuração de fechamento e vencimento do cartão e os dados do lançamento.

## Menu Ajustes e administração

O menu Ajustes oferece quatro modos de visualização:

- **Miniaturas**
- **Ícones**
- **Lista**
- **Detalhes**

Na versão **3.5.3**, o comportamento das faixas de categoria foi ajustado:

| Modo | Organização | Faixas entre grupos |
|---|---|---|
| Miniaturas | Itens lado a lado | Ocultas |
| Ícones | Itens lado a lado | Ocultas |
| Lista | Itens em coluna | Exibidas |
| Detalhes | Itens em coluna | Exibidas |

O painel **ADMIN** permanece no final do menu Ajustes, possui ícone próprio e continua sujeito à regra de permissão já existente. A opção administrativa só deve aparecer para perfis autorizados.

> Os controles de acesso existentes na interface não devem ser considerados, isoladamente, substitutos de validações de autorização no serviço remoto.

## Dados, backup e sincronização

O GestCard foi desenvolvido para evoluir preservando a estrutura de dados existente. As versões 3.5.0 a 3.5.3 tiveram como foco correções de apresentação, organização da interface e comportamento de visualização, sem introduzir migração de dados ou alteração intencional dos registros financeiros.

**Antes de qualquer atualização:**

1. Gere um backup completo em JSON pelo próprio aplicativo.
2. Baixe o arquivo e guarde uma cópia fora do aparelho.
3. Se houver sincronização em nuvem, confira o estado da última sincronização.
4. Não limpe o armazenamento do navegador nem desinstale o PWA como procedimento de atualização.
5. Não substitua nem edite `config.json` sem necessidade: ele pode conter a configuração de conexão do ambiente.
6. Não use CSV, XLSX ou PDF como substituto do backup JSON.

### Backup e restauração

- Use o backup JSON para preservar e restaurar os dados do aplicativo.
- CSV, XLSX e PDF são formatos de consulta, análise ou compartilhamento; não substituem o backup completo.
- Antes de restaurar, confirme que o arquivo pertence ao GestCard e corresponde ao conjunto de dados desejado.
- Ações administrativas de substituição ou restauração podem sobrescrever dados. Leia as confirmações apresentadas pelo aplicativo antes de prosseguir.

### Sincronização

As opções de sincronização, conferência entre aparelho e nuvem e histórico de backups dependem do serviço remoto configurado. Uma mensagem de conexão ou a presença de um botão de sincronização não comprova, por si só, que todos os dados foram recebidos e gravados corretamente no servidor.

## Instalação e atualização

O GestCard é publicado como aplicação web e pode ser instalado como PWA quando o navegador e a hospedagem oferecem suporte.

### Arquivos do pacote 3.5.3

O pacote completo contém os arquivos do front-end e os recursos da aplicação, incluindo:

- `index.html`
- `sw.js` (Service Worker)
- `version.json`
- `manifest.json`
- ícones `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` e `apple-touch-icon.png`
- relatório técnico e instruções da versão

O pacote 3.5.3 não inclui um novo `config.json` nem o código do serviço remoto. **Mantenha o `config.json` já utilizado pelo seu ambiente e preserve o backend/Google Apps Script existente**, salvo se houver uma atualização específica e separada para esses componentes.

### Atualizar uma instalação existente

1. Abra o GestCard e faça um backup JSON completo.
2. Guarde uma cópia dos arquivos atualmente publicados.
3. Extraia o ZIP completo em uma pasta local.
4. Publique os arquivos do pacote no mesmo diretório em que o aplicativo já está hospedado, mantendo a estrutura de diretórios.
5. Preserve o `config.json` do ambiente e os dados/serviços remotos existentes.
6. Não crie uma pasta duplicada, como `GestCard/GestCard/`, se a hospedagem espera os arquivos diretamente na raiz publicada.
7. Aguarde a publicação e abra o aplicativo novamente.
8. Confirme que a versão exibida é **3.5.3**.
9. Confira pessoas, cartões, faturas, compras, parcelas, recebimentos e acordos.
10. Faça um novo backup JSON depois da conferência.

O `index.html`, o `version.json` e o `sw.js` devem pertencer à mesma versão. Se o aplicativo informar divergência de versão, confira os arquivos publicados e o cache do navegador/Service Worker antes de qualquer ação sobre os dados.

### Instalar no celular

1. Abra o endereço publicado do GestCard em um navegador compatível.
2. Utilize a opção **Instalar aplicativo** ou **Adicionar à tela inicial**, quando oferecida pelo navegador.
3. Abra o GestCard pelo ícone instalado.
4. Não limpe os dados do navegador para tentar resolver uma atualização sem antes garantir um backup.

Os nomes e a localização dos comandos de instalação variam conforme o navegador e o sistema operacional.

## Cuidados antes de atualizar

- Faça backup JSON antes de publicar uma nova versão.
- Não apague a base local para forçar a atualização.
- Não altere registros reais para corrigir apenas uma informação visual.
- Confira as configurações de fechamento e vencimento dos cartões.
- Confira os meses de referência dos lançamentos.
- Valide os totais e os registros após a atualização.
- Se houver divergência, interrompa novas alterações e preserve o backup anterior para investigação.

## Limites e segurança

- Este repositório/pacote documenta o aplicativo web. O backend e os serviços externos podem estar em outro projeto.
- A publicação do front-end não atualiza automaticamente o Google Apps Script, planilhas, APIs ou configurações de nuvem.
- O diagnóstico local não comprova a integridade do servidor nem a igualdade entre todos os aparelhos.
- Alertas e estimativas do aplicativo devem ser conferidos com os registros de origem.
- As permissões visuais do aplicativo não substituem validações de autorização no backend.
- Não compartilhe backups JSON publicamente: eles podem conter informações financeiras e dados pessoais.
- Não publique chaves, PINs, tokens, URLs privadas ou credenciais no repositório.

## Histórico de versões

### 3.5.3

- Corrigidas as faixas de categoria do menu Ajustes:
  - ocultas nos modos Miniaturas e Ícones;
  - exibidas como divisórias nos modos Lista e Detalhes.
- ADMIN mantido no final do menu, com ícone próprio e controle de acesso preservado.
- Mantidas as correções de interface das versões anteriores.
- Alterações restritas à apresentação e aos identificadores de versão/cache; sem alteração intencional de dados ou regras financeiras.

### 3.5.2

- Ajustada a altura responsiva dos cards/indicadores do Calendário para manter consistência visual com a Visão.
- Ajustada a organização do menu Ajustes e o posicionamento do ADMIN no final, com ícone próprio e comportamento conforme os modos de visualização.

### 3.5.1

- Padronização visual dos cards do Calendário com a Visão.
- Destaque visual dos controles **Por Pessoa** e **Por Cartão**.
- Ajustes de apresentação no menu Ajustes.

### 3.5.0

- Corrigido o ciclo de fechamento e vencimento para cartões com vencimento no início do mês.
- Painéis de ferramentas do menu Ajustes recolhidos por padrão.
- Removido o Laboratório de Faturas.
- Preservados os valores de faturas, pessoas e registros financeiros; a correção do ciclo não deve reescrever a competência dos lançamentos.

---

## Desenvolvimento e manutenção

Ao modificar o GestCard:

1. Utilize a versão estável mais recente como base.
2. Não reconstrua o aplicativo do zero para fazer ajustes pontuais.
3. Preserve IDs, handlers, estrutura do banco, dados reais e integrações existentes, salvo solicitação expressa e migração planejada.
4. Separe mudanças de interface de mudanças de regras financeiras.
5. Atualize em conjunto a versão do aplicativo, `version.json` e o cache do Service Worker.
6. Faça validações estáticas e testes funcionais antes de distribuir o pacote.
7. Documente cada versão e entregue o pacote completo.

**Versão deste README:** 3.5.3  
**Projeto:** [suportte7/GestCard](https://github.com/suportte7/GestCard)
