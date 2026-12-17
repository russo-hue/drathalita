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
  ['Como funciona a fisioterapia domiciliar?', 'Eu vou até a sua casa no horário que combinarmos. Primeiro, quero entender como é a sua rotina e o que tem sido mais difícil para você. Depois da avaliação, vamos escolher exercícios e orientações que façam sentido para o seu espaço e para o seu momento.'],
  ['Quais regiões são atendidas?', 'Atendo em ' + site.region + '. ' + (site.additionalAreas.length ? 'Áreas confirmadas: ' + site.additionalAreas.join(', ') + '. ' : '') + 'Se estiver em dúvida sobre seu bairro, pode me mandar uma mensagem. Eu verifico a disponibilidade para você antes de combinarmos a visita.'],
  ['Preciso de encaminhamento médico?', site.referral || 'Se você estiver em dúvida sobre o que precisa levar, me conte um pouco sobre o que motivou a procura pela fisioterapia. Posso esclarecer isso antes de marcarmos. Se já tiver recebido orientações da sua equipe de saúde, pode trazê-las no dia da avaliação.'],
  ['Como funciona a primeira avaliação?', 'A primeira visita começa com uma conversa. Você pode me contar, do seu jeito, o que tem sido difícil na rotina e o que gostaria de voltar a fazer com mais segurança. Depois, vamos avaliar alguns movimentos com calma e conversar sobre os próximos passos.'],
  ['Quanto tempo dura uma sessão?', site.duration || 'Na hora de marcar, posso te dizer quanto tempo reservar para a visita. Assim, você consegue se organizar com calma. Se algum familiar quiser acompanhar, também pode se programar.'],
  ['Quantas sessões serão necessárias?', 'É natural querer saber quanto tempo o acompanhamento pode levar. Depois da avaliação, conversamos sobre uma frequência inicial que faça sentido para você. Ao longo das visitas, podemos ajustar o plano conforme suas necessidades e sua evolução.'],
  ['Preciso ter equipamentos em casa?', 'Pode ficar à vontade para me contar o que você já tem em casa. Na avaliação, olhamos juntos para o seu espaço e vemos o que dá para adaptar. Se algum recurso for útil para o seu plano, eu explico para que ele serviria.'],
  ['O atendimento pode ser realizado para idosos?', 'Sim. A visita é pensada de acordo com o ritmo e as necessidades de cada pessoa. Podemos conversar sobre o que mais importa na rotina, como levantar de uma cadeira ou se movimentar pela casa, e definir juntos as prioridades do atendimento.'],
  ['Há atendimento para pacientes com sequelas de AVC?', 'Sim. Se você ou alguém da sua família está se recuperando de um AVC, a primeira visita é um momento para conversar sobre as mudanças na rotina e as atividades que ficaram mais difíceis. A partir da avaliação, podemos combinar os próximos passos, levando em conta os objetivos da pessoa e as orientações da equipe de saúde.'],
  ['Como consultar valores e disponibilidade?', site.prices || 'Pode me chamar pelo WhatsApp, mesmo que ainda esteja só pesquisando. Eu te explico os valores e os horários disponíveis na sua região, e você pode decidir com calma se quer marcar.'],
  ['Como posso agendar?', 'É só me mandar um oi pelo WhatsApp. Você pode começar dizendo em qual bairro mora ou perguntando sobre a primeira visita. A gente conversa e, se quiser marcar, combinamos um horário que funcione para você.'],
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
    "title": "Fisioterapia para o seu momento.",
    "description": "Na primeira visita, conversamos sobre o que está fazendo falta na sua rotina. A partir da avaliação, decidimos juntos por onde começar.",
    "cta": "Converse comigo"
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
    "description": "É natural ter dúvidas antes da primeira visita. Se quiser conversar sobre o atendimento para você ou alguém da sua família, pode me chamar pelo WhatsApp.",
    "cta": "Tire sua dúvida comigo"
  },
  "closing": {
    "title": "Cada movimento importa.",
    "emphasis": "Vamos cuidar da sua recuperação?",
    "description": "Entre em contato para conhecer o atendimento fisioterapêutico domiciliar e esclarecer suas dúvidas."
  }
};
