import type { Stock } from './bench'
import type { Load, Part } from './circuit'

export type Task = {
  loads: Load[]
  stock: Stock
  start: Part[]
  /** What to do first, shown under the bench. */
  opening: string
  /** What happens after everything is connected. */
  ending: 'light' | 'traffic' | 'alarm'
}

export const TASKS = {
  light: {
    loads: [{ pin: '13', kind: 'led-red', resistor: false }],
    stock: { 'led-red': 1, wire: 3 },
    start: [],
    opening: 'Comece pelo LED: leve da bandeja até a placa branca.',
    ending: 'light',
  },
  resistor: {
    loads: [{ pin: '13', kind: 'led-red', resistor: true }],
    stock: { 'led-red': 1, r10k: 1, r220: 1, r22: 1, wire: 4 },
    start: [],
    opening: 'A corrente deve passar pelo resistor e pelo LED, um depois do outro.',
    ending: 'light',
  },
  repair: {
    loads: [{ pin: '13', kind: 'led-red', resistor: true }],
    stock: { 'led-red': 1, r220: 1, wire: 3 },
    start: [
      { id: 'wire-1', kind: 'wire', legs: ['13', 'b7'] },
      { id: 'r220-1', kind: 'r220', legs: ['d5', 'd11'] },
      { id: 'led', kind: 'led-red', legs: ['b12', 'b11'] },
      { id: 'wire-2', kind: 'wire', legs: ['GND2', 'e12'] },
    ],
    opening: 'Aperte Ligar para ver até onde a corrente chega.',
    ending: 'light',
  },
  traffic: {
    loads: [
      { pin: '12', kind: 'led-green', resistor: true },
      { pin: '11', kind: 'led-yellow', resistor: true },
      { pin: '10', kind: 'led-red', resistor: true },
    ],
    stock: { 'led-red': 1, 'led-yellow': 1, 'led-green': 1, r220: 3, wire: 8 },
    start: [],
    opening: 'Cada LED precisa de um resistor. Um só fio pode levar todos ao GND.',
    ending: 'traffic',
  },
  alarm: {
    loads: [
      { pin: '13', kind: 'led-red', resistor: true },
      { pin: '8', kind: 'buzzer', resistor: false },
      { pin: '2', kind: 'button', resistor: false },
    ],
    stock: { 'led-red': 1, r220: 1, buzzer: 1, button: 1, wire: 8 },
    start: [],
    opening: 'O LED precisa do resistor. O outro lado de cada peça volta para o GND.',
    ending: 'alarm',
  },
} satisfies Record<string, Task>

/** The alarm has two parts: building it, and trying it by hand. */
export const ALARM_BUILD = {
  command: 'Monte o alarme: LED no 13, buzzer no 8, botão no 2.',
  hint: 'Cada pino usa um fio até a peça. Do outro lado, tudo volta para o GND. O resistor fica junto do LED.',
}
export const ALARM_PRESS = {
  command: 'Agora aperte o botão vermelho do circuito.',
  hint: 'É o botão que você encaixou na placa branca.',
}
