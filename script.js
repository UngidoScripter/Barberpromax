const translations = {
  pt: {
    title: 'Barbearia Pro Max',
    agendamento: 'Agendamento',
    instagram: 'Instagram',
    avaliacao: 'Avalie-nos',
  },
  en: {
    title: 'Pro Max Barbershop',
    agendamento: 'Booking',
    instagram: 'Instagram',
    avaliacao: 'Rate Us',
  },
  fr: {
    title: 'Barbershop Pro Max',
    agendamento: 'Rendez-vous',
    instagram: 'Instagram',
    avaliacao: 'Évaluez-nous',
  },
  es: {
    title: 'Barbería Pro Max',
    agendamento: 'Reservar',
    instagram: 'Instagram',
    avaliacao: 'Califícanos',
  },
  he: {
    title: 'ברברשופ פרו מקס',
    agendamento: 'קביעת תור',
    instagram: 'אינסטגרם',
    avaliacao: 'דרגו אותנו',
  },
};

// Elementos
const elements = ['title', 'agendamento', 'instagram', 'avaliacao'];

// Função com animação
function changeLanguage(lang) {
  // Salva idioma
  localStorage.setItem('lang', lang);

  elements.forEach((id) => {
    const el = document.getElementById(id);

    // anima saída
    el.classList.remove('show');

    setTimeout(() => {
      el.innerText = translations[lang][id];
      el.classList.add('show');
    }, 150);
  });

  // Direção do texto (hebraico)
  document.body.style.direction = lang === 'he' ? 'rtl' : 'ltr';
}

// Carregar idioma salvo
window.onload = () => {
  const savedLang = localStorage.getItem('lang') || 'pt';

  // aplica classe inicial
  elements.forEach((id) => {
    document.getElementById(id).classList.add('fade', 'show');
  });

  changeLanguage(savedLang);
};
