import { expect, test } from 'vitest'
import { IDLE, step, type DragEvent, type DragState } from './step'

function play(events: DragEvent[], only?: string) {
  const drops: string[] = []
  let state: DragState = IDLE
  for (const event of events) {
    const next = step(state, event, only)
    state = next.state
    if (next.drop) drops.push(`${next.drop.piece}>${next.drop.target}`)
  }
  return { state, drops }
}
const down = (piece: string, pointer = 1): DragEvent => ({ type: 'down', piece, pointer, x: 0, y: 0 })
const move = (x: number, over: string | null = null, pointer = 1): DragEvent => ({ type: 'move', pointer, x, y: 0, over })
const up = (over: string | null = null, pointer = 1): DragEvent => ({ type: 'up', pointer, over })

test('tap a piece, then tap a target', () => {
  const { state, drops } = play([down('a'), move(3), up(), { type: 'target', target: 'box' }])
  expect(drops).toEqual(['a>box'])
  expect(state).toEqual(IDLE)
})
test('drag a piece onto a target', () => {
  const { state, drops } = play([down('a'), move(20, 'box'), up('box')])
  expect(drops).toEqual(['a>box'])
  expect(state).toEqual(IDLE)
})
test('releasing outside drops nothing', () => {
  const { state, drops } = play([down('a'), move(20, 'box'), move(40), up()])
  expect(drops).toEqual([])
  expect(state).toEqual(IDLE)
})
test('an interrupted drag drops nothing', () => {
  const { state, drops } = play([down('a'), move(20, 'box'), { type: 'cancel', pointer: 1 }, up('box')])
  expect(drops).toEqual([])
  expect(state).toEqual(IDLE)
})
test('a second finger is ignored', () => {
  const { drops } = play([down('a'), move(20, 'box'), down('b', 2), move(50, 'other', 2), up('other', 2), up('box')])
  expect(drops).toEqual(['a>box'])
})
test('tapping the selected piece again puts it down', () => {
  expect(play([down('a'), up(), down('a'), up()]).state).toEqual(IDLE)
})
test('tapping another piece changes the selection', () => {
  expect(play([down('a'), up(), down('b'), up()]).state.held).toBe('b')
})
test('the keyboard picks and drops', () => {
  expect(play([{ type: 'pick', piece: 'a' }, { type: 'target', target: 'box' }]).drops).toEqual(['a>box'])
})
test('a target tapped with nothing selected does nothing', () => {
  expect(play([{ type: 'target', target: 'box' }]).drops).toEqual([])
})
test('with a single destination, one tap is enough', () => {
  expect(play([down('a'), up()], 'field').drops).toEqual(['a>field'])
  expect(play([{ type: 'pick', piece: 'a' }], 'field').drops).toEqual(['a>field'])
})
