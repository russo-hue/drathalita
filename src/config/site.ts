export interface Photo {
  src: string;
  alt: string;
  position?: string;
  fit?: 'cover' | 'contain';
}

export interface Training {
  title: string;
  institution: string;
  category: string;
  group: 'academic' | 'continuing';
  year?: number;
  hours?: number;
  logo?: string;
  certificate?: string;
  description?: string;
}

export interface Testimonial {
  quote: string;
  attribution: string;
  authorized: boolean;
}

export const site = {
  origin: 'https://russo-hue.github.io',
  productionPath: '/drathalita/',
  professional: 'Dra. Thalita Pereira da Silva',
  shortName: 'Dra. Thalita Pereira',
  firstName: 'Thalita',
  profession: 'Fisioterapeuta',
  registration: 'CREFITO-3: 353532',
  region: 'Guarulhos e região',
  additionalAreas: [] as string[],
  whatsapp: '5511958585688',
  whatsappMessage: 'Olá, Thalita! Conheci seu trabalho pelo site e gostaria de saber mais sobre o atendimento fisioterapêutico domiciliar.',
  instagram: '',
  duration: '',
  prices: '',
  referral: '',
  photos: {
    hero: null as Photo | null,
    about: null as Photo | null,
  },
  media: {
    symbol: 'media/simbolo.webp',
    illustration: 'media/ilustracao-atendimento.webp',
    illustrationMobile: 'media/ilustracao-atendimento-mobile.webp',
    favicon: 'media/marca-thalita.png',
    share: 'media/compartilhamento.jpg',
  },
  training: [] as Training[],
  showTrainingExamples: true,
  trainingAutoplayMs: 0,
  testimonials: { enabled: false, items: [] as Testimonial[] },
};

export const seo = {
  title: 'Fisioterapia domiciliar em Guarulhos | Dra. Thalita Pereira',
  description: 'Fisioterapia domiciliar em Guarulhos e região com a Dra. Thalita Pereira. Atendimento individualizado para mobilidade, autonomia e recuperação funcional.',
  shareAlt: 'Dra. Thalita Pereira, fisioterapia domiciliar em Guarulhos e região',
};

export const nav = [
  { id: 'inicio', label: 'Início' },
  { id: 'areas', label: 'Áreas de atuação' },
  { id: 'sobre', label: 'Sobre mim' },
  { id: 'domiciliar', label: 'Atendimento domiciliar' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'metodo-aba', label: 'Método ABA' },
  { id: 'duvidas', label: 'Dúvidas frequentes' },
];

export function asset(path = '') {
  return import.meta.env.BASE_URL.replace(/\/?$/, '/') + path.replace(/^\/+/, '');
}

export function canonical(path = '') {
  return new URL(site.productionPath + path.replace(/^\/+/, ''), site.origin).href;
}

export const whatsappUrl = 'https://wa.me/' + site.whatsapp + '?text=' + encodeURIComponent(site.whatsappMessage);
export const contactNumber = site.whatsapp.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
