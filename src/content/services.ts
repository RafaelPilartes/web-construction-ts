import type { Service, ServiceSlug } from '../types/content/service.interface'
import { l, ll, photo } from './helpers'

/** DEMO: the services of a fictional builder. Replace texts, figures and photos with the real company's. */
export const SERVICES: Service[] = [
  {
    slug: 'moradias-e-edificios',
    demo: true,
    title: l('Moradias e edifícios', 'Houses and buildings'),
    short: l('Da fundação às chaves, de uma casa a um prédio de oito pisos.', 'From the footings to the keys, from one house to an eight-storey block.'),
    intro: l(
      'Construímos moradias unifamiliares, condomínios e edifícios de habitação e escritórios em betão armado. Uma equipa própria por obra, um diretor de obra que não muda e um calendário por capítulos que lhe entregamos no primeiro dia.',
      'We build single-family homes, gated estates and residential or office blocks in reinforced concrete. Our own crew on every site, one site manager from start to finish and a schedule by work package, handed to you on day one.',
    ),
    includes: ll(
      ['Estudo do terreno e sondagens', 'Projeto de arquitetura e especialidades', 'Licenciamento municipal', 'Estrutura, alvenarias e coberturas', 'Instalações elétricas e de águas', 'Acabamentos, arranjos exteriores e entrega'],
      ['Site survey and soil tests', 'Architecture and engineering design', 'Municipal permits', 'Structure, masonry and roofs', 'Electrical and plumbing', 'Finishes, landscaping and handover'],
    ),
    process: [
      { title: l('Terreno', 'Site'), body: l('Visitamos, medimos e sondamos o solo antes de desenhar.', 'We visit, measure and test the soil before drawing.') },
      { title: l('Projeto', 'Design'), body: l('Arquitetura e especialidades, desenhadas com quem vai construir.', 'Architecture and engineering, drawn with the people who will build.') },
      { title: l('Estrutura', 'Structure'), body: l('Fundações, pilares, vigas e lajes, com ensaios ao betão.', 'Footings, columns, beams and slabs, with concrete tests.') },
      { title: l('Envolvente', 'Envelope'), body: l('Paredes, cobertura, caixilharia e redes.', 'Walls, roof, windows and services.') },
      { title: l('Entrega', 'Handover'), body: l('Vistoria consigo, chaves e garantias por escrito.', 'Walk-through with you, keys and written warranties.') },
    ],
    facts: [
      { value: '214', label: l('moradias entregues', 'homes delivered') },
      { value: '9', label: l('edifícios de habitação', 'residential blocks') },
      { value: '5 anos', label: l('de garantia estrutural', 'structural warranty') },
    ],
    photo: photo('apartments-luanda', 'Prédios de habitação de oito pisos em Luanda, vistos de cima.', 'Eight-storey residential blocks in Luanda, seen from above.'),
  },
  {
    slug: 'estradas-e-pavimentacao',
    demo: true,
    title: l('Estradas e pavimentação', 'Roads and paving'),
    short: l('Estradas nacionais, vias urbanas e acessos, com frota própria.', 'National roads, city streets and access roads, with our own fleet.'),
    intro: l(
      'Abrimos, reabilitamos e pavimentamos estradas em terra, em betuminoso e em blocos. A frota é nossa (motoniveladoras, cilindros, pavimentadora e camiões), o que nos deixa trabalhar longe de Luanda sem esperar por aluguer.',
      'We build, rebuild and pave roads in gravel, asphalt and concrete blocks. The fleet is ours (graders, rollers, a paver and trucks), so we can work far from Luanda without waiting for hired plant.',
    ),
    includes: ll(
      ['Levantamento topográfico', 'Terraplenagem e drenagem', 'Base e sub-base granular', 'Pavimento betuminoso ou em blocos', 'Passeios, lancis e valetas', 'Sinalização horizontal e vertical'],
      ['Topographic survey', 'Earthworks and drainage', 'Granular base and sub-base', 'Asphalt or block paving', 'Sidewalks, kerbs and gutters', 'Road markings and signs'],
    ),
    process: [
      { title: l('Levantamento', 'Survey'), body: l('Topografia e estado do traçado existente.', 'Topography and the state of the existing road.') },
      { title: l('Terraplenagem', 'Earthworks'), body: l('Cortes, aterros e passagens hidráulicas.', 'Cuts, fills and culverts.') },
      { title: l('Base', 'Base'), body: l('Camadas granulares compactadas e ensaiadas.', 'Compacted and tested granular layers.') },
      { title: l('Pavimento', 'Surface'), body: l('Betuminoso a quente ou blocos, com controlo de espessura.', 'Hot-mix asphalt or blocks, with thickness checks.') },
      { title: l('Sinalização', 'Markings'), body: l('Marcas, sinais e entrega ao dono da obra.', 'Markings, signs and handover to the owner.') },
    ],
    facts: [
      { value: '412 km', label: l('de estrada feita ou reabilitada', 'of road built or rebuilt') },
      { value: '38', label: l('máquinas na frota própria', 'machines in our own fleet') },
    ],
    photo: photo('road-new', 'Estrada acabada de pavimentar a atravessar uma planície seca.', 'Freshly paved road crossing a dry plain.'),
  },
  {
    slug: 'obras-publicas',
    demo: true,
    title: l('Obras públicas', 'Public works'),
    short: l('Escolas, mercados, centros de saúde e equipamentos para municípios.', 'Schools, markets, health posts and civic buildings.'),
    intro: l(
      'Concorremos a empreitadas públicas com alvará próprio e entregamos dentro do prazo do contrato. Sabemos que uma escola tem de abrir no início do ano letivo e que um mercado não pode fechar a meio da obra.',
      'We bid for public contracts under our own licence and deliver within the contract term. A school has to open at the start of the school year, and a market cannot close halfway through the works.',
    ),
    includes: ll(
      ['Preparação de propostas e cadernos de encargos', 'Construção de raiz e ampliações', 'Obra faseada com o equipamento em uso', 'Autos de medição mensais', 'Telas finais e manual de manutenção'],
      ['Tender preparation', 'New builds and extensions', 'Phased works while the building stays open', 'Monthly progress measurements', 'As-built drawings and maintenance manual'],
    ),
    process: [
      { title: l('Concurso', 'Tender'), body: l('Leitura do caderno de encargos e visita ao local.', 'Reading the specifications and visiting the site.') },
      { title: l('Planeamento', 'Planning'), body: l('Faseamento para não parar o serviço público.', 'Phasing so the public service keeps running.') },
      { title: l('Obra', 'Works'), body: l('Equipa própria e fiscalização do dono da obra.', 'Our own crew, inspected by the client.') },
      { title: l('Receção', 'Acceptance'), body: l('Receção provisória, correções e receção definitiva.', 'Provisional acceptance, fixes and final acceptance.') },
    ],
    facts: [
      { value: '27', label: l('escolas construídas ou ampliadas', 'schools built or extended') },
      { value: '11', label: l('províncias com obra pública', 'provinces with public works') },
    ],
    photo: photo('concrete-pour', 'Dois trabalhadores a espalhar betão numa laje armada, com um edifício de telhado vermelho atrás.', 'Two workers spreading concrete over a rebar slab, with a red-roofed building behind.'),
  },
  {
    slug: 'agua-e-saneamento',
    demo: true,
    title: l('Furos de água e saneamento', 'Water wells and sanitation'),
    short: l('Furos, bombagem, reservatórios e redes de esgotos.', 'Boreholes, pumping, tanks and sewer networks.'),
    intro: l(
      'Fazemos a pesquisa, a perfuração e o equipamento de furos de água, com bomba manual ou solar, e construímos redes de abastecimento e de esgotos. Cada furo é ensaiado e a água analisada antes da entrega.',
      'We survey, drill and equip water boreholes with hand or solar pumps, and build supply and sewer networks. Every borehole is pump-tested and the water analysed before handover.',
    ),
    includes: ll(
      ['Estudo hidrogeológico', 'Perfuração e revestimento do furo', 'Ensaio de caudal e análise da água', 'Bomba manual ou solar e reservatório', 'Redes de abastecimento e esgotos', 'Formação de quem vai manter o sistema'],
      ['Hydrogeological survey', 'Drilling and casing', 'Yield test and water analysis', 'Hand or solar pump and storage tank', 'Supply and sewer networks', 'Training for the people who will run it'],
    ),
    process: [
      { title: l('Pesquisa', 'Survey'), body: l('Geofísica para escolher onde furar.', 'Geophysics to choose where to drill.') },
      { title: l('Perfuração', 'Drilling'), body: l('Furo, revestimento e maciço filtrante.', 'Drilling, casing and gravel pack.') },
      { title: l('Ensaio', 'Testing'), body: l('Caudal, rebaixamento e qualidade da água.', 'Yield, drawdown and water quality.') },
      { title: l('Equipamento', 'Fitting'), body: l('Bomba, reservatório e ponto de água.', 'Pump, tank and water point.') },
    ],
    facts: [
      { value: '186', label: l('furos de água abertos', 'boreholes drilled') },
      { value: '64 km', label: l('de redes de água e esgotos', 'of water and sewer mains') },
    ],
    photo: photo('water-tanks', 'Reservatórios de água sobre uma estrutura elevada, em terra seca, ao fim da tarde.', 'Water tanks on a raised stand over dry ground, in the late afternoon.'),
  },
  {
    slug: 'remodelacoes',
    demo: true,
    title: l('Remodelações', 'Renovations'),
    short: l('Cozinhas, casas de banho, fachadas ou a casa inteira.', 'Kitchens, bathrooms, façades or the whole house.'),
    intro: l(
      'Antes de orçamentar, abrimos o que for preciso para ver o que está por trás das paredes. Assim o preço não muda a meio da obra. Trabalhamos com a casa habitada quando é possível e deixamos tudo limpo ao fim de cada dia.',
      'Before we quote, we open up whatever is needed to see what is behind the walls, so the price does not change halfway through. We work around you when the house is lived in and leave it clean at the end of each day.',
    ),
    includes: ll(
      ['Diagnóstico de humidades e fissuras', 'Demolições e remoção de entulho', 'Redes novas de água e eletricidade', 'Cozinhas e casas de banho chave na mão', 'Impermeabilização de coberturas e fachadas', 'Pintura e acabamentos'],
      ['Damp and crack survey', 'Strip-out and debris removal', 'New plumbing and wiring', 'Turnkey kitchens and bathrooms', 'Roof and façade waterproofing', 'Painting and finishes'],
    ),
    process: [
      { title: l('Diagnóstico', 'Survey'), body: l('Abrimos, medimos e fotografamos o estado real.', 'We open up, measure and photograph what is really there.') },
      { title: l('Proposta', 'Quote'), body: l('Preço fechado por divisão, com opções de acabamento.', 'Fixed price per room, with finish options.') },
      { title: l('Obra', 'Works'), body: l('Faseada por divisões, com a casa protegida.', 'Room by room, with the house protected.') },
      { title: l('Entrega', 'Handover'), body: l('Limpeza final e lista de pequenas correções.', 'Final clean and a snagging list.') },
    ],
    facts: [
      { value: '94', label: l('remodelações concluídas', 'renovations completed') },
      { value: '0 Kz', label: l('de derrapagem nas últimas 20', 'over budget on the last 20') },
    ],
    photo: photo('room-works', 'Sala em remodelação, com as paredes estucadas e ferramentas no chão.', 'Room being renovated, with freshly plastered walls and tools on the floor.'),
  },
  {
    slug: 'fiscalizacao',
    demo: true,
    title: l('Fiscalização de obra', 'Site supervision'),
    short: l('Acompanhamos a obra de outro empreiteiro por si.', 'We supervise another contractor’s works on your behalf.'),
    intro: l(
      'Já tem empreiteiro? Ficamos do seu lado: controlamos a qualidade do betão e das armaduras, medimos o que foi feito antes de cada pagamento e avisamos cedo quando o prazo começa a escorregar.',
      'Already have a contractor? We work on your side: we check the concrete and the rebar, measure what was done before each payment and warn you early when the schedule starts to slip.',
    ),
    includes: ll(
      ['Revisão do projeto e do orçamento', 'Controlo de qualidade dos materiais', 'Ensaios de betão e de solos', 'Medições e autos de pagamento', 'Relatório semanal com fotografias', 'Apoio na receção da obra'],
      ['Design and budget review', 'Material quality control', 'Concrete and soil tests', 'Measurements and payment certificates', 'Weekly report with photos', 'Support at handover'],
    ),
    process: [
      { title: l('Revisão', 'Review'), body: l('Lemos projeto, contrato e orçamento.', 'We read the design, contract and budget.') },
      { title: l('Visitas', 'Visits'), body: l('Presença semanal ou permanente na obra.', 'Weekly or full-time presence on site.') },
      { title: l('Controlo', 'Control'), body: l('Ensaios, medições e registo de cada fase.', 'Tests, measurements and a record of every stage.') },
      { title: l('Receção', 'Acceptance'), body: l('Lista de defeitos e acompanhamento das correções.', 'Defect list and follow-up of the fixes.') },
    ],
    facts: [
      { value: '58', label: l('obras fiscalizadas', 'projects supervised') },
      { value: '7 dias', label: l('entre relatórios, no máximo', 'between reports, at most') },
    ],
    photo: photo('inspection', 'Três técnicos de colete refletor a inspecionar paredes de betão numa obra.', 'Three inspectors in high-visibility vests checking concrete walls on site.'),
  },
]

export const serviceBySlug = (slug: string): Service | undefined => SERVICES.find((service) => service.slug === slug)

export const SERVICE_SLUGS: ServiceSlug[] = SERVICES.map((service) => service.slug)
