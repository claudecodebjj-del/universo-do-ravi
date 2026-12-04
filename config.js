/* =========================================================
   UNIVERSO DO RAVI — CONFIGURAÇÃO (edite só este arquivo)
   ========================================================= */
window.RAVI = {
  // O site funciona com UM link só na bio: o endereço da página principal (index.html).
  // Dica: use ?src=tiktok, ?src=insta ou ?src=youtube no fim do link de cada rede para saber de onde vêm as vendas.

  // ---- Hotmart
  checkoutCurso:    "https://pay.hotmart.com/O108729806V?checkoutMode=10",      // checkout do curso (com order bump configurado na Hotmart)
  checkoutUpsell:   "https://pay.hotmart.com/F108785030N",     // Ravi Monetiza (R$ 97)
  checkoutDownsell: "https://pay.hotmart.com/T108784992W",   // E-book Ravi Monetiza (R$ 47)
  // Revisões (vendidas pelo WhatsApp): 3 pilotos https://pay.hotmart.com/G108729857J · 1 episódio https://pay.hotmart.com/Y108729875B

  // ---- WhatsApp (só números, com 55 + DDD). Ex.: 5567999999999
  whatsapp: "5567992280410",
  grupoAlunos: "https://chat.whatsapp.com/HMRB38w3kbsJYWqEthjuEq",

  // ---- Captação de leads: cole a URL do Apps Script (veja funil/LEADS-GOOGLE-SHEETS.md)
  endpointLeads: "https://script.google.com/macros/s/AKfycbwe8e56s_odPiewkbEEybgRT9z--CQaK1SJgIh2i6zKwBeTNODg-AfU1JeIatLZKXzx/exec",

  // ---- Vídeos das aulas (área do aluno). No seu PC, os vídeos ficam em Desktop\videos animados\universo-do-ravi.
  // Quando hospedar, troque pela pasta/URL onde os vídeos estiverem.
  videosAulas: "../../videos animados/universo-do-ravi/",

  emailSuporte: "claudecodebjj@gmail.com",

  // ---- Resultados reais (prints de métricas, comentários e depoimentos com autorização).
  // Coloque a imagem em resultados/ e adicione aqui. A seção aparece sozinha quando tiver itens.
  // Ex.: { img: "resultados/print1.jpg", texto: "Parte 3 da série passou de 50 mil views" }
  resultados: []
};
