/** Pure rules for moving a piece by drag, by tap-then-tap, or by keyboard. */
export type DragState = {
  held: string | null
  over: string | null
  dragging: boolean
  press: { piece: string; pointer: number; x: number; y: number; wasHeld: boolean } | null
}
export type DragEvent =
  | { type: 'down'; piece: string; pointer: number; x: number; y: number }
  | { type: 'move'; pointer: number; x: number; y: number; over: string | null }
  | { type: 'up'; pointer: number; over: string | null }
  | { type: 'cancel'; pointer: number }
  | { type: 'pick'; piece: string }
  | { type: 'target'; target: string }

type Drop = { piece: string; target: string }

export const IDLE: DragState = { held: null, over: null, dragging: false, press: null }
const DRAG_DISTANCE = 6

/** `only` is set when there is a single destination: then one tap is enough. */
export function step(state: DragState, event: DragEvent, only?: string): { state: DragState; drop?: Drop } {
  const { press } = state
  switch (event.type) {
    case 'down':
      if (press) return { state } // second finger
      return {
        state: {
          ...IDLE,
          held: event.piece,
          press: { piece: event.piece, pointer: event.pointer, x: event.x, y: event.y, wasHeld: state.held === event.piece },
        },
      }
    case 'move': {
      if (press?.pointer !== event.pointer) return { state }
      const dragging = state.dragging || Math.hypot(event.x - press.x, event.y - press.y) >= DRAG_DISTANCE
      const over = dragging ? event.over : null
      return { state: dragging === state.dragging && over === state.over ? state : { ...state, dragging, over } }
    }
    case 'up':
      if (press?.pointer !== event.pointer) return { state }
      if (state.dragging) {
        return { state: IDLE, drop: event.over ? { piece: press.piece, target: event.over } : undefined }
      }
      if (only) return { state: IDLE, drop: { piece: press.piece, target: only } }
      return { state: press.wasHeld ? IDLE : { ...IDLE, held: press.piece } }
    case 'cancel':
      return { state: press?.pointer === event.pointer ? IDLE : state }
    case 'pick':
      if (only) return { state: IDLE, drop: { piece: event.piece, target: only } }
      return { state: state.held === event.piece ? IDLE : { ...IDLE, held: event.piece } }
    case 'target':
      return state.held && !press ? { state: IDLE, drop: { piece: state.held, target: event.target } } : { state }
  }
}
