# D3X — Finanças Pessoais Offline-First

Aplicativo Android de controle financeiro pessoal feito para refletir o saldo real de hoje, sem nuvem, sem rastreamento e sem permissões desnecessárias no sistema.

> **Status do projeto:** repositório de código-fonte mantido privado. Este espaço funciona exclusivamente como vitrine de interface, fluxo e decisões técnicas. No momento, o app é restrito a uso próprio e testes fechados (sem distribuição pública de APK).

## O que o D3X resolve

- **Carteira em regime de caixa:** a tela inicial exibe apenas entradas, saídas e pagamentos de fatura efetivados até a data local. Valores futuros ficam fora do saldo até o dia certo.
- **Cartão sem dupla contagem:** fechamento e vencimento configuráveis, compras parceladas distribuídas automaticamente entre faturas e pagamento parcial com barra de progresso. No PDF e no relatório, compras no crédito ficam marcadas como `Na fatura` e só impactam o caixa na quitação.
- **Relatório em 5 janelas:** filtros de **Dia**, **Semana**, **Quinzena**, **Mês** e **Ano**, separando **Entradas**, **Saídas** e **Cartão**, com gráfico proporcional por faixa de dias.
- **Privacidade local:** bloqueio por PIN de 4 dígitos ou biometria, botão de olho na Home que mascara valores críticos (`R$ •••••`) em todas as abas e alertas exclusivamente dentro do aplicativo.
- **Arquivos sob seu controle:** geração offline de relatórios em PDF, CSV e backup JSON com escolha entre **Salvar no dispositivo** (via `StorageAccessFramework`) ou **Compartilhar**.

## Capturas

| Início (Carteira) | Modo Privacidade | Cartão de Crédito | Relatório (Mês) |
| :---: | :---: | :---: | :---: |
| ![Início](./assets/01-inicio.jpg) | ![Privacidade](./assets/02-inicio-privado.jpg) | ![Cartão](./assets/03-cartao.jpg) | ![Relatório](./assets/04-relatorio.jpg) |

| Filtro da Fatura | Exportação Local | Bloqueio PIN / Biometria |
| :---: | :---: | :---: |
| ![Filtro fatura](./assets/05-fatura-modal.jpg) | ![Exportação](./assets/06-export-modal.jpg) | ![Bloqueio PIN](./assets/07-pin-lock.jpg) |

![PDF do Relatório gerado localmente](./assets/08-pdf-exportado.jpg)

## Arquitetura e Decisões Técnicas

- **Stack:** React Native com Expo SDK 51, TypeScript estrito, Hermes (~1,93 MB no bundle Android) e `AsyncStorage` offline-first.
- **Exportação:** `expo-print`, `expo-file-system` (`StorageAccessFramework`) e fallback via `expo-sharing`.
- **Datas locais:** padronização em `YYYY-MM-DD` sem conversão UTC, evitando virada antecipada de dia às 21h em horário brasileiro.
- **Navegação Android:** `BackHandler` global priorizando fechamento de modais e histórico entre abas.
- **Permissões mínimas:** remoção do `expo-notifications`, mantendo alertas apenas internos e eliminando permissões de notificação e alarme exato no Android.