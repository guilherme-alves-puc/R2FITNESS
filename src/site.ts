// Fonte única dos dados do negócio. Edite aqui; o site inteiro acompanha.
// Só entra o que foi confirmado com a academia: campo vazio = a informação não aparece no site.

export const site = {
  name: 'R2 Fitness',
  title: 'R2 Fitness | Academia em Pedra de Guaratiba, RJ',
  description:
    'Conheça a R2 Fitness em Pedra de Guaratiba, Rio de Janeiro. Treinos para todos os níveis, aulas coletivas e um ambiente focado em força, saúde e qualidade de vida.',

  address: {
    street: 'Rua Belchior da Fonseca, nº 421',
    district: 'Pedra de Guaratiba',
    city: 'Rio de Janeiro',
    state: 'RJ',
  },

  phoneDisplay: '+55 21 99944-3350',
  whatsappNumber: '5521999443350',
  whatsappMessage:
    'Olá! Conheci a R2 Fitness pelo site e gostaria de saber mais sobre a academia, planos e horários.',

  // URL completa do perfil oficial (ex.: https://www.instagram.com/usuario/). Vazio = links de Instagram ocultos.
  instagramUrl: '',

  // Horário de funcionamento confirmado (ex.: 'Seg a sex, 6h às 22h'). Vazio = o site manda perguntar no WhatsApp.
  hours: '',

  // Convênios aparecem só depois de confirmados com a academia.
  partnersConfirmed: false,
  partners: ['Gympass Silver', 'TotalPass TP2'],

  nav: [
    { label: 'A academia', href: '#academia' },
    { label: 'Estrutura', href: '#estrutura' },
    { label: 'Treinos', href: '#treinos' },
    { label: 'Resultados', href: '#resultados' },
    { label: 'Localização', href: '#localizacao' },
  ],
};

export const whatsapp = (message = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

const { street, district, city, state } = site.address;
const mapsQuery = encodeURIComponent(`${site.name}, ${street.replace('nº ', '')}, ${district}, ${city}, ${state}`);
export const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
