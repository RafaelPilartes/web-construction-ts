import type { Company } from '../types/content/company.interface'
import { l, ll, photo } from './helpers'

/**
 * DEMO: Soleira is a fictional company. The founding year, history, figures, licences, certifications,
 * contacts and the founder are invented (the phone numbers are zeros, the email uses the reserved
 * `.example` domain). Replace every value here with the real company's before going live.
 */
export const COMPANY: Company = {
  demo: true,
  name: 'Soleira',
  legalName: 'Soleira — Construção e Obras, Lda.',
  foundedYear: 1998,
  foundedIn: 'Benguela',
  tagline: l('Construção civil e obras públicas, em Angola desde 1998.', 'Building and civil works in Angola since 1998.'),
  contacts: {
    demo: true,
    phone: { display: '+244 000 000 000', href: 'tel:+244000000000' },
    whatsapp: { display: '+244 000 000 001', href: 'https://wa.me/244000000001' },
    email: { display: 'ola@soleira.example', href: 'mailto:ola@soleira.example' },
    address: ll(['Via S8, Edifício 0, 1.º andar', 'Talatona, Luanda', 'Angola'], ['Via S8, Building 0, 1st floor', 'Talatona, Luanda', 'Angola']),
    hours: ll(['Segunda a sexta, 7h30–17h30', 'Sábado, 8h–12h (só obra)'], ['Monday to Friday, 7:30–17:30', 'Saturday, 8:00–12:00 (sites only)']),
    lon: 13.18,
    lat: -8.92,
  },
  stats: [
    { demo: true, value: 28, label: l('anos de obra', 'years building') },
    { demo: true, value: 340, label: l('obras entregues', 'projects delivered') },
    { demo: true, value: 412, suffix: ' km', label: l('de estrada feita', 'of road built') },
    { demo: true, value: 186, label: l('furos de água', 'water boreholes') },
    { demo: true, value: 260, label: l('pessoas na equipa', 'people on the team') },
    { demo: true, value: 14, label: l('províncias com obra', 'provinces worked in') },
  ],
  timeline: [
    {
      demo: true,
      year: 1998,
      title: l('Uma carrinha e três pedreiros', 'One pickup and three masons'),
      body: l('Armindo Calunga abre a Soleira em Benguela, a fazer muros, anexos e as primeiras casas de vizinhos.', 'Armindo Calunga starts Soleira in Benguela, building walls, extensions and the first houses for neighbours.'),
    },
    {
      demo: true,
      year: 2003,
      title: l('A primeira escola', 'The first school'),
      body: l('Primeira empreitada pública: uma escola de seis salas no Huambo, entregue dois meses antes do prazo.', 'First public contract: a six-classroom school in Huambo, handed over two months early.'),
    },
    {
      demo: true,
      year: 2008,
      title: l('Sede em Luanda', 'Head office in Luanda'),
      body: l('A empresa muda a sede para Luanda e passa a ter alvará para obras públicas de maior dimensão.', 'The company moves its head office to Luanda and is licensed for larger public works.'),
    },
    {
      demo: true,
      year: 2011,
      title: l('Frota própria', 'Our own fleet'),
      body: l('Compra da primeira pavimentadora e dos primeiros cilindros. Nasce a divisão de estradas.', 'The first paver and rollers are bought. The roads division is born.'),
    },
    {
      demo: true,
      year: 2015,
      title: l('Água onde não havia', 'Water where there was none'),
      body: l('Com uma sonda própria, a Soleira abre os primeiros 50 furos de água no Cunene e no Namibe.', 'With its own drilling rig, Soleira sinks its first 50 boreholes in Cunene and Namibe.'),
    },
    {
      demo: true,
      year: 2019,
      title: l('Qualidade por escrito', 'Quality in writing'),
      body: l('Sistema de gestão da qualidade certificado e um laboratório de ensaios de betão e solos em obra.', 'Certified quality management system and an on-site lab for concrete and soil tests.'),
    },
    {
      demo: true,
      year: 2024,
      title: l('Um milhão de horas', 'A million hours'),
      body: l('A equipa passa um milhão de horas de trabalho sem nenhum acidente com baixa.', 'The team passes one million working hours without a single lost-time injury.'),
    },
    {
      demo: true,
      year: 2026,
      title: l('Hoje', 'Today'),
      body: l('260 pessoas, obra em 14 províncias e a segunda geração da família na direção técnica.', '260 people, works in 14 provinces and the family’s second generation running engineering.'),
    },
  ],
  values: [
    { title: l('Preço que não muda', 'A price that holds'), body: l('Vemos o terreno e o que está por trás das paredes antes de dar um número.', 'We look at the site and behind the walls before we give you a number.') },
    { title: l('Uma cara do princípio ao fim', 'One face from start to finish'), body: l('O diretor de obra que conhece na primeira visita é o que lhe entrega as chaves.', 'The site manager you meet on the first visit is the one who hands you the keys.') },
    { title: l('Todos voltam para casa', 'Everyone goes home'), body: l('Nenhum prazo vale um acidente. A segurança é a primeira conversa de cada dia de obra.', 'No deadline is worth an injury. Safety is the first conversation on every site day.') },
    { title: l('Gente da terra', 'Local people'), body: l('Em cada obra fora de Luanda, contratamos e formamos pessoas do sítio.', 'On every site outside Luanda, we hire and train people from the area.') },
  ],
  credentials: [
    {
      demo: true,
      kind: 'license',
      title: l('Alvará de empreiteiro de obras públicas', 'Public works contractor licence'),
      code: 'N.º 0000-DEMO · Classe 7',
      scope: l('Edifícios, vias de comunicação, obras hidráulicas e saneamento.', 'Buildings, roads, hydraulic works and sanitation.'),
      validUntil: '2028',
    },
    {
      demo: true,
      kind: 'license',
      title: l('Alvará de obras particulares', 'Private works licence'),
      code: 'N.º 0001-DEMO · Classe 6',
      scope: l('Construção, reabilitação e demolição de edifícios.', 'Building construction, refurbishment and demolition.'),
      validUntil: '2028',
    },
    {
      demo: true,
      kind: 'certification',
      title: l('ISO 9001 · Gestão da qualidade', 'ISO 9001 · Quality management'),
      code: 'Cert. DEMO-9001',
      scope: l('Construção de edifícios, estradas e redes de água.', 'Construction of buildings, roads and water networks.'),
      validUntil: '2027',
    },
    {
      demo: true,
      kind: 'certification',
      title: l('ISO 45001 · Segurança e saúde no trabalho', 'ISO 45001 · Occupational health and safety'),
      code: 'Cert. DEMO-45001',
      scope: l('Todas as obras e o estaleiro central.', 'All sites and the central yard.'),
      validUntil: '2027',
    },
  ],
  founder: {
    demo: true,
    name: 'Eng. Armindo Calunga',
    role: l('Fundador e presidente do conselho de administração', 'Founder and chairman'),
    photo: photo('founder', 'Retrato a preto e branco de um senhor de barba grisalha, sentado, a olhar de frente.', 'Black-and-white portrait of a grey-bearded man, seated, looking straight ahead.'),
    quote: l('Uma obra boa é a que ninguém comenta vinte anos depois, porque continua de pé e a servir.', 'A good building is one nobody talks about twenty years later, because it is still standing and still in use.'),
    message: ll(
      [
        'Comecei com uma carrinha, três pedreiros e um caderno onde apontava tudo o que gastava. O caderno ainda existe. Mudou a escala, não mudou a regra: dizer ao cliente quanto custa antes de começar e cumprir.',
        'Hoje fazemos estradas, escolas e redes de água em catorze províncias, mas continuo a ir à obra. É lá que se vê se uma empresa é séria: no ferro bem atado, no entulho que não fica para trás, na equipa que conhece o nome do cliente.',
        'Se nos confiar a sua obra, vai falar comigo ou com alguém que aprendeu comigo. É essa a nossa garantia.',
      ],
      [
        'I started with a pickup, three masons and a notebook where I wrote down everything I spent. The notebook still exists. The scale has changed, the rule has not: tell the client what it costs before you start, and keep your word.',
        'Today we build roads, schools and water networks in fourteen provinces, but I still go to the sites. That is where you see whether a company is serious: in rebar tied properly, in rubble not left behind, in a crew that knows the client by name.',
        'If you trust us with your project, you will be talking to me or to someone who learned from me. That is our guarantee.',
      ],
    ),
  },
  safety: {
    demo: true,
    intro: l(
      'Uma obra com pressa é uma obra perigosa. Cada dia começa com quinze minutos de conversa de segurança, e qualquer pessoa da equipa pode parar um trabalho se achar que não é seguro.',
      'A rushed site is a dangerous site. Every day starts with a fifteen-minute safety talk, and anyone on the crew can stop a job they think is unsafe.',
    ),
    stats: [
      { demo: true, value: 1000000, suffix: '+', label: l('horas sem acidentes com baixa', 'hours without lost-time injuries') },
      { demo: true, value: 32, suffix: ' h', label: l('de formação por pessoa, por ano', 'of training per person, per year') },
      { demo: true, value: 100, suffix: '%', label: l('das equipas com EPI completo', 'of crews with full PPE') },
    ],
    practices: ll(
      ['Conversa de segurança diária antes de começar', 'Entivação em todas as valas com mais de 1,5 m', 'Andaimes montados e verificados por equipa certificada', 'Técnico de segurança em cada obra com mais de 20 pessoas', 'Direito de parar o trabalho, para toda a gente'],
      ['Daily safety talk before work starts', 'Shoring in every trench deeper than 1.5 m', 'Scaffolding erected and checked by a certified team', 'A safety officer on every site with more than 20 people', 'The right to stop work, for everyone'],
    ),
    photo: photo('safety-vests', 'Dois técnicos de capacete e colete refletor numa visita à obra.', 'Two inspectors in hard hats and high-visibility vests on a site visit.'),
  },
  social: [
    { label: 'LinkedIn', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'Facebook', href: '#' },
  ],
}
