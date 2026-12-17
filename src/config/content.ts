import { site, type Training } from './site';

export const hero = {
  label: 'Fisioterapia domiciliar em ' + site.region,
  title: 'Cuidar do seu movimento é cuidar da sua',
  emphasis: 'qualidade de vida.',
  description: 'Atendimento fisioterapêutico em casa, com escuta e um plano de cuidado voltado à sua recuperação, mobilidade e autonomia.',
  trust: ['Atendimento individualizado', 'Cuidado no seu ambiente', 'Plano terapêutico personalizado'],
};

export const situations = [
  ['Dores na rotina', 'Dores musculares ou articulares que atrapalham tarefas do dia a dia.'],
  ['Dificuldade de locomoção', 'Mudanças no equilíbrio, na caminhada ou na capacidade de se deslocar até uma clínica.'],
  ['Recuperação de lesões ou cirurgias', 'Acompanhamento para retomar atividades após acidentes, fraturas ou cirurgias.'],
  ['Alterações neurológicas', 'Necessidade de apoio para recuperar ou preservar a mobilidade e a autonomia, inclusive após um AVC.'],
];

export const services = [
  { icon: 'bone', tag: 'Traumato-ortopédica', title: 'Fisioterapia traumato-ortopédica', description: 'Cuidado de lesões musculares e articulares e de limitações ligadas a condições ortopédicas.' },
  { icon: 'brain', tag: 'Neurofuncional', title: 'Fisioterapia neurofuncional', description: 'Acompanhamento de alterações neurológicas, incluindo sequelas de AVC, com foco na mobilidade, no equilíbrio e na coordenação.' },
  { icon: 'heart', tag: 'Fisioterapia para idosos', title: 'Fisioterapia para idosos', description: 'Atendimento voltado à força, ao equilíbrio e à mobilidade da pessoa idosa, com orientações para reduzir o risco de quedas.' },
  { icon: 'movement', tag: 'Reabilitação funcional', title: 'Reabilitação funcional', description: 'Exercícios e orientações voltados às atividades que fazem parte da rotina de cada pessoa.' },
  { icon: 'clipboard', tag: 'Pós-cirúrgica', title: 'Recuperação pós-cirúrgica', description: 'Acompanhamento da recuperação de movimento, força e função, respeitando as orientações da equipe assistente.' },
  { icon: 'hand', tag: 'Tratamento da dor', title: 'Tratamento da dor', description: 'Avaliação das limitações e estratégias fisioterapêuticas para lidar com a dor durante os movimentos.' },
] as const;

export const about = [
  'Sou a ' + site.professional + ', fisioterapeuta. Meu trabalho é ajudar você a ganhar autonomia em atividades importantes do seu dia, como levantar com segurança, caminhar pela casa ou voltar à sua rotina.',
  'Em cada atendimento, começo ouvindo o que você precisa e entendendo como é a sua rotina. A partir da avaliação, traçamos objetivos e um plano de cuidado que pode ser ajustado ao longo do acompanhamento.',
];

export const homeBenefits = [
  ['Sem deslocamento', 'A sessão acontece na sua casa, em horário combinado.'],
  ['Exercícios no seu ambiente', 'O plano considera o espaço, os recursos e as atividades que fazem parte da sua rotina.'],
  ['Família por perto', 'Quando fizer sentido para você, familiares podem acompanhar e receber orientações.'],
  ['Objetivos definidos com você', 'A avaliação orienta o plano e a evolução ajuda a decidir os próximos passos.'],
];

export const steps = [
  { icon: 'message', title: 'Entre em contato', text: 'Mande uma mensagem pelo WhatsApp para saber como funciona o atendimento.' },
  { icon: 'calendar', title: 'Agende sua avaliação', text: 'Confirme a área atendida, tire suas dúvidas e combine um horário.' },
  { icon: 'clipboard', title: 'Faça a avaliação', text: 'Na primeira visita, conversamos sobre a sua rotina e avaliamos os movimentos e as dificuldades que fazem parte dela.' },
  { icon: 'movement', title: 'Acompanhe seu plano', text: 'Definimos objetivos e ajustamos o plano terapêutico conforme a sua evolução.' },
] as const;

export const faqs = [
  ['Como funciona a fisioterapia domiciliar?', 'A sessão é presencial e acontece na casa do paciente, com horário marcado. As orientações e os exercícios são adaptados após avaliação.'],
  ['Quais regiões são atendidas?', 'O atendimento é em ' + site.region + '. ' + (site.additionalAreas.length ? 'Áreas confirmadas: ' + site.additionalAreas.join(', ') + '. ' : '') + 'Confirme pelo WhatsApp se há disponibilidade no seu bairro.'],
  ['Preciso de encaminhamento médico?', site.referral || 'Converse comigo antes de agendar. Se já tiver orientações da equipe de saúde, você pode levá-las à avaliação.'],
  ['Como funciona a primeira avaliação?', 'Conversamos sobre a rotina e os objetivos do paciente e avaliamos os movimentos relevantes para definir os próximos passos.'],
  ['Quanto tempo dura uma sessão?', site.duration || 'Consulte a duração prevista pelo WhatsApp ao agendar.'],
  ['Quantas sessões serão necessárias?', 'A frequência e o número de sessões são definidos de acordo com a avaliação, os objetivos e a evolução do paciente.'],
  ['Preciso ter equipamentos em casa?', 'Na avaliação, combinamos quais recursos fazem sentido para o seu plano e o que pode ser adaptado ao seu espaço.'],
  ['O atendimento pode ser realizado para idosos?', 'Sim. O atendimento a pessoas idosas é individualizado e pode incluir trabalho de força, equilíbrio e mobilidade, de acordo com a avaliação.'],
  ['Há atendimento para pacientes com sequelas de AVC?', 'Sim. A avaliação orienta o plano fisioterapêutico de acordo com as limitações funcionais, os objetivos e as orientações da equipe de saúde.'],
  ['Como consultar valores e disponibilidade?', site.prices || 'Me chame pelo WhatsApp para consultar os valores e os horários disponíveis na sua região.'],
  ['Como posso agendar?', 'Use o botão de WhatsApp para conversar comigo e combinar sua avaliação domiciliar.'],
];

export const demoTraining: Training[] = [
  { title: 'Exemplo de formação inicial', institution: 'Instituição de exemplo', category: 'Formação acadêmica', group: 'academic' },
  { title: 'Exemplo de graduação', institution: 'Instituição de exemplo', category: 'Graduação', group: 'academic', year: 2020, description: 'Registro fictício para testar a apresentação. Visível apenas na prévia de desenvolvimento.' },
  { title: 'Exemplo de pós-graduação', institution: 'Instituição de exemplo', category: 'Pós-graduação', group: 'academic', year: 2023 },
  { title: 'Exemplo de aperfeiçoamento', institution: 'Instituição de exemplo', category: 'Curso complementar', group: 'continuing', hours: 40 },
];

export const pageCopy = {
  "recognize": {
    "label": "Quando procurar fisioterapia",
    "title": "O movimento ficou mais difícil?",
    "description": "Se você ou alguém da sua família tem enfrentado dificuldades para se mover, uma avaliação pode ajudar a entender quais cuidados fazem sentido para a rotina.",
    "cta": "Converse comigo sobre a avaliação"
  },
  "services": {
    "label": "Áreas de atuação",
    "title": "Fisioterapia para diferentes necessidades.",
    "description": "O atendimento começa com uma avaliação individual para definir o que é importante trabalhar em cada etapa.",
    "cta": "Consultar atendimento"
  },
  "about": {
    "label": "Sobre mim",
    "intro": "Olá, eu sou a"
  },
  "home": {
    "label": "Atendimento domiciliar",
    "title": "Cuidado",
    "emphasis": "no conforto da sua casa.",
    "description": "Levo o atendimento fisioterapêutico até você. A sessão acontece em um espaço familiar, com um plano adaptado às suas necessidades e à sua rotina.",
    "cta": "Consulte sua região"
  },
  "steps": {
    "label": "Como funciona",
    "title": "Da primeira mensagem ao plano de cuidado."
  },
  "faq": {
    "label": "Dúvidas frequentes",
    "title": "Antes da sua primeira sessão.",
    "description": "Se ainda tiver dúvidas sobre a visita ou o agendamento, podemos conversar pelo WhatsApp.",
    "cta": "Tire sua dúvida comigo"
  },
  "closing": {
    "title": "Cada movimento importa.",
    "emphasis": "Vamos cuidar da sua recuperação?",
    "description": "Entre em contato para conhecer o atendimento fisioterapêutico domiciliar e esclarecer suas dúvidas."
  }
};
