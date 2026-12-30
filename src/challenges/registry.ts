import { computing } from './computing/steps'
import { electronics } from './electronics/steps'
import { python } from './python/steps'
import { robotics } from './robotics/steps'
import type { Category } from './types'
import { web } from './web/steps'

export const CATEGORIES: Category[] = [
  { id: 'informatica', title: 'Informática', steps: computing },
  { id: 'eletronica', title: 'Eletrônica', steps: electronics },
  { id: 'robotica', title: 'Robótica', steps: robotics },
  { id: 'python', title: 'Python', steps: python },
  { id: 'web', title: 'Web', steps: web },
]
