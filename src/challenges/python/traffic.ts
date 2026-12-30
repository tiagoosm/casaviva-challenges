export type Light = 'verde' | 'amarelo' | 'vermelho'
export type StreetCommand = 'semaforo.verde()' | 'semaforo.amarelo()' | 'semaforo.vermelho()' | 'robo.atravessar()'
export type StreetLine = { id: string; code: StreetCommand }
export type StreetStep = {
  line: string
  light: Light
  cars: 'waiting' | 'passing' | 'slowing' | 'stopped' | 'braking'
  robot: 'waiting' | 'crossed' | 'scared'
  /** What went wrong in the street, in words. */
  problem?: string
}

export const STREET_LINES: StreetLine[] = [
  { id: 'green', code: 'semaforo.verde()' },
  { id: 'cross', code: 'robo.atravessar()' },
  { id: 'red', code: 'semaforo.vermelho()' },
  { id: 'yellow', code: 'semaforo.amarelo()' },
]
export const STREET_START: StreetStep = { line: '', light: 'vermelho', cars: 'waiting', robot: 'waiting' }

function next(now: StreetStep, { id, code }: StreetLine): StreetStep {
  const step = { ...now, line: id }
  switch (code) {
    case 'semaforo.verde()':
      return { ...step, light: 'verde', cars: 'passing' }
    case 'semaforo.amarelo()':
      if (now.light !== 'verde') return { ...step, light: 'amarelo', problem: 'O amarelo avisa que o verde vai acabar. Os carros já estavam parados.' }
      return { ...step, light: 'amarelo', cars: 'slowing' }
    case 'semaforo.vermelho()':
      if (now.light === 'verde') return { ...step, light: 'vermelho', cars: 'braking', problem: 'O vermelho veio sem aviso e o carro freou em cima da faixa.' }
      if (now.light === 'vermelho') return { ...step, problem: 'O sinal já estava vermelho. Comece com o verde, para os carros passarem.' }
      return { ...step, light: 'vermelho', cars: 'stopped' }
    case 'robo.atravessar()':
      if (now.light !== 'vermelho')
        return { ...step, cars: 'braking', robot: 'scared', problem: `O robô foi para a rua com o sinal ${now.light}. Que susto!` }
      return { ...step, robot: 'crossed' }
  }
}

/** Runs the lines on the street, stopping at the first one that goes wrong. */
export function runStreet(lines: StreetLine[]): StreetStep[] {
  const steps: StreetStep[] = []
  for (const line of lines) {
    const step = next(steps.at(-1) ?? STREET_START, line)
    steps.push(step)
    if (step.problem) break
  }
  return steps
}
