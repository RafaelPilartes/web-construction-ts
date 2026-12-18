import type { SiteCopy } from '../types/siteCopy.interface'

export const pt: SiteCopy = {
  meta: {
    title: 'Soleira · Construção, fase a fase',
    description: 'Soleira, construtora fictícia: da marcação do terreno à sala acabada, fase a fase.',
  },
  header: {
    homeLabel: 'Soleira, voltar ao início',
    languageLabel: 'Idioma',
  },
  intro: {
    eyebrow: 'Soleira · construção de moradias',
  },
  phases: {
    terrain: {
      kicker: 'Terreno',
      title: 'Uma casa começa no chão que se marca.',
      body: 'Antes do primeiro saco de cimento, o terreno é limpo e nivelado. Depois, com estacas e linhas esticadas, desenha-se no chão o contorno exato da casa, para que cada parede nasça no sítio certo.',
      stillAlt: 'Maquete do terreno vazio, com estacas e linhas a marcar o contorno da casa.',
    },
    foundation: {
      kicker: 'Fundação e laje',
      title: 'O que não se vê é o que aguenta.',
      body: 'Abrem-se as valas, arma-se o ferro e betona-se a fundação. Por cima assenta a laje: uma base plana e firme, um pouco acima do terreno, que mantém a casa longe da humidade e da água das chuvas.',
      stillAlt: 'A fundação e a laje de betão já assentes no terreno.',
    },
    structure: {
      kicker: 'Pilares e vigas',
      title: 'Primeiro, o esqueleto.',
      body: 'Os pilares sobem nos cantos e onde há mais carga, e as vigas ligam-nos no topo. É esta estrutura de betão armado que leva o peso do telhado até à fundação.',
      stillAlt: 'Pilares e vigas de betão erguidos sobre a laje.',
    },
    walls: {
      kicker: 'Paredes e janelas',
      title: 'A casa ganha rosto.',
      body: 'Entre os pilares levantam-se as paredes de alvenaria e deixam-se os vãos. As janelas ficam em lados opostos, para o ar atravessar a casa e a luz da tarde entrar sem a aquecer demais.',
      stillAlt: 'Paredes brancas levantadas, com as janelas e a porta nos seus vãos.',
    },
    roof: {
      kicker: 'Telhado',
      title: 'O telhado assenta e a obra fecha.',
      body: 'A cobertura protege do sol forte e das chuvadas e completa a silhueta. A partir daqui, a obra já tem forma de casa.',
      stillAlt: 'A casa acabada, com o telhado cor de laterite, à luz do fim da tarde.',
    },
    interior: {
      kicker: 'Interior',
      title: 'Entre. A sala está pronta.',
      body: 'A porta abre-se para a sala, com o sol da tarde a entrar pela janela lateral. A obra termina aqui. O que fica é o espaço onde se vive.',
      stillAlt: 'Vista da sala a partir da porta de entrada: sofá, tapete, mesa baixa e candeeiro.',
    },
  },
  rail: {
    label: 'Fases da obra',
    phaseOf: 'de',
  },
  scene: {
    loading: 'A preparar a maquete…',
  },
  footer: {
    disclaimer: 'Projeto de demonstração do UI Lab. A Soleira é uma marca fictícia: nesta página não há obras, clientes nem números reais.',
  },
}
