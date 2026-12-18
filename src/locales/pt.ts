import { pagesPt } from './pages.pt'
import type { SiteCopy } from '../types/siteCopy.interface'

export const pt: SiteCopy = {
  meta: {
    title: 'Soleira · Construção, fase a fase',
    description: 'Soleira, construtora fictícia: da marcação do terreno à sala acabada, fase a fase.',
  },
  header: {
    homeLabel: 'Soleira, voltar ao início',
    languageLabel: 'Idioma',
    skipToContent: 'Saltar a animação e ir para os serviços',
  },
  intro: {
    eyebrow: 'Soleira · construção e obras',
  },
  phases: {
    terrain: {
      kicker: 'Terreno',
      title: 'Uma casa começa no chão que se marca.',
      body: 'Antes do primeiro saco de cimento, o terreno é limpo e nivelado. Depois, com estacas e linhas esticadas, desenha-se no chão o contorno exato da casa, para que cada parede nasça no sítio certo.',
      stillAlt: 'Maquete do terreno vazio, com estacas e linhas a marcar o contorno da casa, junto à rua.',
    },
    foundation: {
      kicker: 'Fundação e laje',
      title: 'O que não se vê é o que aguenta.',
      body: 'Abrem-se as valas, arma-se o ferro e betona-se a fundação. Por cima assenta a laje: uma base plana e firme, um pouco acima do terreno, que mantém a casa longe da humidade e da água das chuvas.',
      stillAlt: 'A fundação e a laje de betão da casa e da garagem já assentes no terreno.',
    },
    structure: {
      kicker: 'Pilares e vigas',
      title: 'Primeiro vem o esqueleto.',
      body: 'Os pilares sobem nos cantos e onde há mais carga, as vigas ligam-nos e betona-se a laje do primeiro piso. É esta estrutura de betão armado que leva o peso da casa até à fundação.',
      stillAlt: 'Estrutura de betão de dois pisos: pilares, vigas e a laje do primeiro piso com a pala da entrada.',
    },
    walls: {
      kicker: 'Paredes e janelas',
      title: 'A casa ganha rosto.',
      body: 'Entre os pilares levantam-se as paredes e deixam-se os vãos. Os envidraçados grandes ficam virados ao jardim, as janelas em lados opostos deixam o ar atravessar a casa, e o ripado de madeira filtra o sol da tarde.',
      stillAlt: 'Paredes dos dois pisos levantadas, com os envidraçados, a porta, o portão da garagem e o ripado de madeira.',
    },
    roof: {
      kicker: 'Cobertura e exteriores',
      title: 'A cobertura fecha a casa.',
      body: 'A laje de cobertura e a platibanda fecham a casa por cima. Seguem-se o muro e o portão, o jardim e a piscina. A obra fica acabada.',
      stillAlt: 'A moradia acabada, com jardim, piscina, muro e portão, à luz do fim da tarde.',
    },
    interior: {
      kicker: 'Interior',
      title: 'Entre. A sala está pronta.',
      body: 'A porta abre-se para a sala, com o sol da tarde a entrar pela janela lateral e o jardim do outro lado do vidro. A obra termina aqui. O que fica é o espaço onde se vive.',
      stillAlt: 'Vista da sala a partir da porta de entrada: sofá, mesa redonda, tapete, candeeiro e envidraçado para o jardim.',
    },
  },
  rail: {
    label: 'Fases da obra',
    phaseOf: 'de',
  },
  scene: {
    loading: 'A preparar a maquete…',
    progress: 'Carregamento da maquete 3D',
  },
  showcase: {
    kicker: 'Maquete interativa',
    title: 'A tua casa',
    intro: 'A mesma casa, agora para explorar. Mude a cor da fachada, veja-a à noite ou separe os pisos para espreitar o interior.',
    hint: 'Arraste para rodar a casa',
    hintTouch: 'Deslize para os lados para rodar a casa',
    modelLabel: 'Maquete 3D da casa. Use as setas para rodar e as teclas + e − para aproximar.',
    keyboardHint: 'Setas para rodar · + e − para aproximar',
    facadeLabel: 'Fachada',
    finishes: { cal: 'Cal', laterite: 'Laterite', betao: 'Betão' },
    lightLabel: 'Luz',
    day: 'Fim de tarde',
    night: 'Noite',
    viewLabel: 'Vista',
    assembled: 'Montada',
    exploded: 'Por pisos',
    zoomIn: 'Aproximar',
    zoomOut: 'Afastar',
    reset: 'Repor a vista',
    staticNote: 'Movimento reduzido: aqui a casa aparece em imagens paradas, que mudam com as opções.',
    stillAlt: 'A moradia acabada vista de frente e de lado, com a fachada, a luz e a vista escolhidas.',
  },
  works: {
    coverAlt: 'A moradia acabada da maquete, com jardim, piscina e muro, à luz do fim da tarde.',
  },
  pages: pagesPt,
}
