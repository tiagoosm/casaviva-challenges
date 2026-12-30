export type Action = 'subir' | 'girar' | 'sumir' | 'noite'
export type World = { rocket: '' | 'subir' | 'girar' | 'sumir'; night: boolean }

export const ACTIONS: Action[] = ['girar', 'noite', 'sumir', 'subir']
export const BUTTONS: { text: string; wants: Action }[] = [
  { text: 'Lançar', wants: 'subir' },
  { text: 'Ver estrelas', wants: 'noite' },
]
export const START: World = { rocket: '', night: false }

/** One entry per button: the action in its onclick, or an empty text. Two placed actions trade places. */
export const attach = (wiring: string[], action: string, button: number) =>
  wiring.map((now, i) => (i === button ? action : now === action ? wiring[button] : now))

export const right = (wiring: string[], button: number) => wiring[button] === BUTTONS[button].wants

export function press(world: World, action: string): World {
  if (action === 'noite') return { ...world, night: true }
  return action ? { ...world, rocket: action as World['rocket'] } : world
}

/** What is left on the page after an action changes place: only the effects of correct buttons. */
export const rewire = (wiring: string[], world: World): World => ({
  rocket: right(wiring, 0) && world.rocket === 'subir' ? 'subir' : '',
  night: right(wiring, 1) && world.night,
})

export const done = (wiring: string[], world: World) =>
  right(wiring, 0) && right(wiring, 1) && world.rocket === 'subir' && world.night
