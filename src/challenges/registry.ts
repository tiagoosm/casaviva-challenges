import { computing } from './computing/steps'
import { electronics, gatesLab } from './electronics/steps'
import { python } from './python/steps'
import { robotics } from './robotics/steps'
import type { Category } from './types'
import { web } from './web/steps'

export const CATEGORIES: Category[] = [
  {
    id: 'informatica',
    title: 'Informática',
    about: 'Arquivos, senhas e golpes: aprenda a cuidar do computador e a não cair em armadilha.',
    steps: computing,
  },
  {
    id: 'eletronica',
    title: 'Eletrônica',
    about: 'Descubra como um aparelho toma decisões só com fios ligados e desligados.',
    lab: gatesLab,
    steps: electronics,
  },
  {
    id: 'robotica',
    title: 'Robótica',
    about: 'Monte circuitos com o Arduino, uma placa pequena que controla luzes, sons e botões.',
    steps: robotics,
  },
  {
    id: 'python',
    title: 'Python',
    about: 'Dê ordens a um robô em Python, uma língua que o computador entende.',
    steps: python,
  },
  {
    id: 'web',
    title: 'Web',
    about: 'Veja o código que existe por trás de uma página da internet e mude o que ela mostra.',
    steps: web,
  },
]
