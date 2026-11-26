/* ===== EDITE SÓ ESTE ARQUIVO ===== */
window.SITE_CONFIG = {
  // ID do contêiner do Google Tag Manager (ex.: 'GTM-AB12CD3'). O GA4 é configurado DENTRO do GTM.
  gtmId: '',

  // WhatsApp da Stella: só números, com 55 + DDD. Vazio = os botões abrem o Direct do Instagram.
  instagramDirect: 'https://ig.me/m/teacherstellarodrigues',
  whatsapp: '5549999951333',
  mensagemWhatsapp: 'Oi, Stella! Vi seu site e quero agendar minha reunião inicial.',

  // FEEDBACKS: coloque as imagens em assets/feedbacks/ e liste aqui (somente com autorização).
  // Ex.: { imagem: 'assets/feedbacks/feedback-01.webp', descricao: 'Feedback de Ana sobre a entrevista em inglês' }
  feedbacks: [
    { imagem: 'assets/feedbacks/feedback-aluno-01.webp', descricao: 'Aluno conta que está vendo seu avanço e vai continuar por mais 6 meses' },
    { imagem: 'assets/feedbacks/feedback-aluno-02.webp', descricao: 'Aluna conta que está adorando as aulas, didáticas e proveitosas, e que se sente segura para falar e praticar' },
    { imagem: 'assets/feedbacks/feedback-aluno-03.webp', descricao: 'Aluna conta que se sente à vontade e livre para tentar pronunciar as palavras sem medo' },
    { imagem: 'assets/feedbacks/feedback-aluno-04.webp', descricao: 'Aluno conta que está adorando as aulas e percebeu seu progresso ao participar de uma call com pessoas de outros lugares' }
  ],

  // VÍDEOS (YouTube "não listado" ou Vimeo, somente com autorização). Use só o ID do vídeo.
  // Ex.: { tipo: 'youtube', id: 'AbC123xyz00', titulo: 'Conversa sobre o livro da semana' }
  // A seção de vídeos fica escondida enquanto esta lista estiver vazia.
  videos: [],

  // ATIVIDADES INTERATIVAS (ativo: false esconde o botão)
  atividades: [
    { titulo: 'Playlist of my life', url: 'https://playlistofmylife.netlify.app/', ativo: true },
    // Ligue depois de trocar o nome e os dados da aluna que aparecem na página
    { titulo: 'My routine', url: 'https://incredible-beijinho-ca65ef.netlify.app/', ativo: false }
  ]
};
