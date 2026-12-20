const EYE_OPEN_ICON = `
  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"></path>
  <circle cx="12" cy="12" r="3"></circle>
`;

const EYE_OFF_ICON = `
  <path d="M10.7 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.3"></path>
  <path d="M6.6 6.6A17.7 17.7 0 0 0 2 12s3.5 7 10 7a10.8 10.8 0 0 0 5.4-1.4"></path>
  <line x1="2" y1="2" x2="22" y2="22"></line>
`;

const SCREENS = {
  inicio: {
    src: './assets/01-inicio.jpg',
    alt: 'Aba Início do D3X com Saldo Atual, Entradas, Saídas e card de Cartão de Crédito',
    tag: 'Carteira',
    pillClass: 'pill-emerald',
    title: 'Saldo disponível agora e resumo da fatura',
    text: 'Logo ao abrir, o card principal traz Saldo Atual, Entradas em verde esmeralda e Saídas em coral. Abaixo, o card de Cartão de Crédito mostra a fatura atual com status, datas de fechamento e vencimento e quantidade de compras no ciclo. No topo ficam os três atalhos geométricos: olho de privacidade, sino de alertas internos e ajustes.',
    points: [
      'Botão de ação rápida + fixo no canto inferior direito para novos lançamentos.',
      'Barra inferior minimalista entre Início, Cartão, Relatório e Extrato.',
    ],
  },
  privacidade: {
    src: './assets/02-inicio-privado.jpg',
    alt: 'Aba Início do D3X com modo privacidade ativo ocultando os valores com pontos',
    tag: 'Privacidade',
    pillClass: 'pill-neutral',
    title: 'Ocultamento instantâneo sem quebrar o layout',
    text: 'Ao tocar no ícone de olho na tela inicial, o estado é salvo localmente e todos os saldos e totais críticos são substituídos por R$ ••••• em todas as abas — mantendo cores de referência, datas, status da fatura e contagens legíveis.',
    points: [
      'O botão fica apenas no topo da Home para manter as demais telas limpas.',
      'Valores dentro de formulários de edição e arquivos exportados continuam íntegros.',
    ],
  },
  cartao: {
    src: './assets/03-cartao.jpg',
    alt: 'Aba Cartão de Crédito mostrando ciclo 02/2027, barra de progresso e compra parcelada',
    tag: 'Cartão de Crédito',
    pillClass: 'pill-amber',
    title: 'Faturas futuras, parcelas e pagamento parcial',
    text: 'A faixa horizontal compara a fatura atual (01/2027) e os ciclos seguintes (02/2027, 03/2027...). Cada ciclo traz barra de progresso de quitação, comparação Pago versus Restante, atalho para configurar datas e lista de compras do período.',
    points: [
      'Compras parceladas exibem exatamente qual parcela cai no ciclo (ex.: Parcela 2/10).',
      'Edição, exclusão e exportação da fatura ficam acessíveis direto na tela.',
    ],
  },
  relatorio: {
    src: './assets/04-relatorio.jpg',
    alt: 'Aba Relatório do D3X em modo Mês com gráfico de barras por faixa de dias',
    tag: 'Relatório',
    pillClass: 'pill-emerald',
    title: 'Detalhamento completo em 5 janelas de tempo',
    text: 'Os seletores Dia, Semana, Quinzena, Mês e Ano permitem navegar entre passado e futuro pelas setas laterais. Os três indicadores separam Entradas, Saídas de caixa e Cartão, enquanto o gráfico mostra o peso de cada faixa de dias.',
    points: [
      'Saldo do Período considera apenas Entradas menos Saídas de caixa (inclui pagamentos de fatura).',
      'Rodapé fixo compara o intervalo escolhido com o Saldo atual hoje (caixa).',
    ],
  },
  pin: {
    src: './assets/07-pin-lock.jpg',
    alt: 'Tela de bloqueio offline por PIN de 4 dígitos e opção de Biometria',
    tag: 'Segurança',
    pillClass: 'pill-coral',
    title: 'Bloqueio local com PIN e biometria',
    text: 'Antes de expor qualquer dado financeiro, o aplicativo exige o PIN de 4 dígitos ou autenticação biométrica do próprio aparelho — sem servidores externos, senhas em nuvem ou login social.',
    points: [
      'Teclado numérico amplo em tema escuro com feedback visual discreto.',
      'Persistência e validação realizadas inteiramente no dispositivo.',
    ],
  },
};

const heroImg = document.getElementById('hero-img');
const privacyToggle = document.getElementById('privacy-toggle');
const privacyIcon = document.getElementById('privacy-icon');
const privacyLabel = document.getElementById('privacy-label');
let isPrivate = false;

privacyToggle.addEventListener('click', () => {
  isPrivate = !isPrivate;
  privacyToggle.setAttribute('aria-pressed', String(isPrivate));
  privacyIcon.innerHTML = isPrivate ? EYE_OFF_ICON : EYE_OPEN_ICON;
  privacyLabel.textContent = isPrivate
    ? 'Mostrar valores de exemplo'
    : 'Testar modo privacidade';
  heroImg.src = isPrivate ? './assets/02-inicio-privado.jpg' : './assets/01-inicio.jpg';
  heroImg.alt = isPrivate
    ? 'Tela inicial do D3X com modo privacidade ativado'
    : 'Tela inicial do D3X com Saldo Atual de R$ 5.634,84 e fatura 01/2027 em aberto';
});

const tourTabs = document.querySelectorAll('.tour-tab');
const tourImg = document.getElementById('tour-img');
const tourTag = document.getElementById('tour-tag');
const tourTitle = document.getElementById('tour-title');
const tourText = document.getElementById('tour-text');
const tourPoints = document.getElementById('tour-points');

tourTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const screen = SCREENS[tab.dataset.screen];
    if (!screen) return;

    tourTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
    });

    tourImg.src = screen.src;
    tourImg.alt = screen.alt;
    tourTag.className = `pill ${screen.pillClass}`;
    tourTag.textContent = screen.tag;
    tourTitle.textContent = screen.title;
    tourText.textContent = screen.text;
    tourPoints.innerHTML = screen.points.map((point) => `<li>${point}</li>`).join('');
  });
});

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = '';
}

document.querySelectorAll('.zoomable').forEach((img) => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.dataset.zoomCaption || img.alt;
    lightbox.hidden = false;
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !lightbox.hidden) closeLightbox();
});