import type { FaqItem, JobOpening, Partner, PressItem, TeamMember } from '../types/content/people.interface'
import { l, ll } from './helpers'

/** DEMO: invented people. No photos on purpose: the cards show initials until real portraits exist. */
export const TEAM: TeamMember[] = [
  { demo: true, name: 'Armindo Calunga', role: l('Fundador e presidente', 'Founder and chairman'), since: 1998 },
  { demo: true, name: 'Helena Calunga', role: l('Diretora técnica', 'Technical director'), since: 2009 },
  { demo: true, name: 'Joaquim Mbala', role: l('Diretor da divisão de estradas', 'Head of roads'), since: 2011 },
  { demo: true, name: 'Rosa Kiameso', role: l('Diretora financeira', 'Finance director'), since: 2006 },
  { demo: true, name: 'Fernando Tchipa', role: l('Responsável de água e saneamento', 'Head of water and sanitation'), since: 2015 },
  { demo: true, name: 'Marta Nzinga', role: l('Técnica superior de segurança', 'Head of health and safety'), since: 2017 },
  { demo: true, name: 'Abel Sakaita', role: l('Encarregado geral', 'General foreman'), since: 2001 },
  { demo: true, name: 'Luísa Bento', role: l('Arquiteta coordenadora', 'Lead architect'), since: 2020 },
]

/** DEMO: invented companies. Their logos are drawn for this project; none is a real brand. */
export const PARTNERS: Partner[] = [
  { demo: true, id: 'planalto', name: 'Planalto Habitação', kind: 'client', sector: l('Promoção imobiliária', 'Property development'), since: 2012 },
  { demo: true, id: 'baia-azul', name: 'Baía Azul', kind: 'client', sector: l('Condomínios', 'Gated estates'), since: 2023 },
  { demo: true, id: 'mulemba', name: 'Mulemba Imobiliária', kind: 'client', sector: l('Habitação', 'Housing'), since: 2017 },
  { demo: true, id: 'kanjala', name: 'Kanjala Agro', kind: 'client', sector: l('Agroindústria', 'Agribusiness'), since: 2019 },
  { demo: true, id: 'esperanca', name: 'Rede Escolar Esperança', kind: 'client', sector: l('Educação', 'Education'), since: 2003 },
  { demo: true, id: 'fontes-claras', name: 'Fundação Fontes Claras', kind: 'client', sector: l('Água e comunidades', 'Water and communities'), since: 2015 },
  { demo: true, id: 'betoes-morro', name: 'Betões do Morro', kind: 'supplier', sector: l('Betão pronto', 'Ready-mix concrete'), since: 2008 },
  { demo: true, id: 'ferro-malha', name: 'Ferro & Malha', kind: 'supplier', sector: l('Aço para armaduras', 'Reinforcing steel'), since: 2004 },
  { demo: true, id: 'tubagem-atlantico', name: 'Tubagem Atlântico', kind: 'supplier', sector: l('Tubagens e acessórios', 'Pipes and fittings'), since: 2014 },
  { demo: true, id: 'asfaltos-sul', name: 'Asfaltos do Sul', kind: 'supplier', sector: l('Betuminosos', 'Asphalt'), since: 2011 },
  { demo: true, id: 'vidros-horizonte', name: 'Vidros Horizonte', kind: 'supplier', sector: l('Caixilharia e vidro', 'Windows and glazing'), since: 2016 },
  { demo: true, id: 'furomax', name: 'Furomax', kind: 'supplier', sector: l('Equipamento de sondagem', 'Drilling equipment'), since: 2015 },
  { demo: true, id: 'linha-dupla', name: 'Linha Dupla', kind: 'supplier', sector: l('Atelier de arquitetura', 'Architecture studio'), since: 2018 },
  { demo: true, id: 'terra-firme', name: 'Terra Firme', kind: 'supplier', sector: l('Laboratório geotécnico', 'Geotechnical lab'), since: 2010 },
]

/** DEMO: answers describe a fictional company's way of working. Adapt to the real terms and policies. */
export const FAQ: FaqItem[] = [
  {
    demo: true,
    topic: 'geral',
    question: l('Quanto tempo demora um orçamento?', 'How long does a quote take?'),
    answer: l('Respondemos ao pedido em dois dias úteis e marcamos a visita. Depois da visita, o orçamento fechado demora de uma a três semanas, conforme a obra.', 'We reply within two working days and book a visit. After the visit, a fixed quote takes one to three weeks, depending on the project.'),
  },
  {
    demo: true,
    topic: 'geral',
    question: l('Trabalham fora de Luanda?', 'Do you work outside Luanda?'),
    answer: l('Sim. Temos obra em catorze províncias e um estaleiro móvel para obras longe das cidades.', 'Yes. We have works in fourteen provinces and a mobile yard for sites far from the cities.'),
  },
  {
    demo: true,
    topic: 'geral',
    question: l('Como funcionam os pagamentos?', 'How do payments work?'),
    answer: l('Por fases da obra, contra autos de medição que pode verificar. Nunca pedimos o valor total adiantado.', 'In stages, against progress measurements you can check. We never ask for the full amount up front.'),
  },
  {
    demo: true,
    topic: 'geral',
    question: l('Que garantias dão?', 'What warranties do you give?'),
    answer: l('Cinco anos para a estrutura e dois anos para acabamentos e instalações, por escrito no contrato.', 'Five years on the structure and two years on finishes and services, in writing in the contract.'),
  },
  {
    demo: true,
    topic: 'moradias-e-edificios',
    question: l('Tratam do licenciamento?', 'Do you handle permits?'),
    answer: l('Sim. Preparamos o projeto e acompanhamos o processo junto da administração municipal até à licença de construção.', 'Yes. We prepare the design and follow the process with the municipality until the building permit is issued.'),
  },
  {
    demo: true,
    topic: 'moradias-e-edificios',
    question: l('Posso visitar a obra quando quiser?', 'Can I visit the site whenever I like?'),
    answer: l('Pode, com o diretor de obra. E todas as semanas recebe fotografias e o ponto da situação.', 'Yes, with the site manager. And every week you get photos and a progress update.'),
  },
  {
    demo: true,
    topic: 'estradas-e-pavimentacao',
    question: l('Fazem só a pavimentação de um acesso privado?', 'Will you pave just a private access road?'),
    answer: l('Fazemos, a partir de cerca de 500 m², em betuminoso ou em blocos de betão.', 'Yes, from about 500 m², in asphalt or concrete blocks.'),
  },
  {
    demo: true,
    topic: 'agua-e-saneamento',
    question: l('E se o furo não der água?', 'What if the borehole finds no water?'),
    answer: l('O estudo geofísico reduz muito esse risco. Se mesmo assim o furo sair seco, o contrato diz à partida quanto paga e onde fazemos o segundo.', 'The geophysical survey greatly reduces that risk. If a hole still comes out dry, the contract sets out in advance what you pay and where we drill the second.'),
  },
  {
    demo: true,
    topic: 'remodelacoes',
    question: l('Posso continuar a viver em casa durante a obra?', 'Can I stay in the house during the works?'),
    answer: l('Na maior parte dos casos, sim: trabalhamos por divisões e deixamos tudo limpo ao fim do dia.', 'In most cases, yes: we work room by room and leave everything clean at the end of the day.'),
  },
  {
    demo: true,
    topic: 'fiscalizacao',
    question: l('A fiscalização trabalha para quem?', 'Who does the supervisor work for?'),
    answer: l('Só para si, dono da obra. Não temos nenhuma relação com o empreiteiro que fiscalizamos.', 'Only for you, the owner. We have no ties to the contractor we supervise.'),
  },
]

/** DEMO: invented openings. */
export const JOBS: JobOpening[] = [
  {
    demo: true,
    slug: 'engenheiro-civil-de-obra',
    title: l('Engenheiro(a) civil de obra', 'Site civil engineer'),
    place: 'Luanda',
    type: l('Efetivo · tempo inteiro', 'Permanent · full time'),
    summary: l('Direção de obra em edifícios de habitação, do arranque à receção.', 'Running residential building sites, from start to handover.'),
    requirements: ll(['Licenciatura em engenharia civil', '3 anos ou mais em obra', 'Carta de condução'], ['Degree in civil engineering', '3+ years on site', 'Driving licence']),
  },
  {
    demo: true,
    slug: 'encarregado-de-pavimentacao',
    title: l('Encarregado(a) de pavimentação', 'Paving foreman'),
    place: 'Lubango',
    type: l('Contrato de obra', 'Fixed-term, per project'),
    summary: l('Coordenar a equipa e as máquinas de pavimentação na reabilitação de estradas.', 'Leading the paving crew and machines on road rebuilds.'),
    requirements: ll(['Experiência com betuminoso a quente', 'Disponibilidade para deslocações'], ['Experience with hot-mix asphalt', 'Willing to travel']),
  },
  {
    demo: true,
    slug: 'tecnico-de-seguranca',
    title: l('Técnico(a) de segurança no trabalho', 'Health and safety officer'),
    place: 'Benguela',
    type: l('Efetivo · tempo inteiro', 'Permanent · full time'),
    summary: l('Planos de segurança, formação diária e inspeções às frentes de obra.', 'Safety plans, daily training and inspections of work fronts.'),
    requirements: ll(['Certificação de técnico de segurança', 'Experiência em construção'], ['Safety officer certification', 'Construction experience']),
  },
  {
    demo: true,
    slug: 'operador-de-sonda',
    title: l('Operador(a) de sonda', 'Drilling rig operator'),
    place: 'Ondjiva',
    type: l('Contrato de obra', 'Fixed-term, per project'),
    summary: l('Operar a sonda de perfuração e apoiar os ensaios de caudal.', 'Operating the drilling rig and helping with pump tests.'),
    requirements: ll(['Experiência em perfuração', 'Carta de pesados (valoriza-se)'], ['Drilling experience', 'Heavy vehicle licence (a plus)']),
  },
]

/** DEMO: invented outlets and headlines. */
export const PRESS: PressItem[] = [
  { demo: true, outlet: 'Revista Obra & Cidade', date: '2026-03', title: l('“Construir sem pressa é construir uma vez”: 28 anos de Soleira', '“Build without hurry and you build once”: 28 years of Soleira') },
  { demo: true, outlet: 'Jornal do Planalto', date: '2025-09', title: l('Estrada Lubango–Chibia abre antes da época das chuvas', 'Lubango–Chibia road opens ahead of the rainy season') },
  { demo: true, outlet: 'Rádio Comunitária do Sul', date: '2024-02', title: l('Vinte e quatro aldeias do Cunene com água à porta', 'Twenty-four Cunene villages get water at their door') },
  { demo: true, outlet: 'Boletim da Construção', date: '2023-11', title: l('Um milhão de horas sem acidentes: como se chega lá', 'A million hours without injuries: how you get there') },
]
