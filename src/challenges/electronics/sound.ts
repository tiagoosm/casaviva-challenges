let context: AudioContext | undefined
let muted = false

export const isMuted = () => muted
export const setMuted = (value: boolean) => void (muted = value)

const TUNES = {
  bell: { type: 'sine', notes: [1175, 932], length: 0.3 },
  siren: { type: 'triangle', notes: [660, 880, 660, 880], length: 0.18 },
} as const

/** Only called after a tap. A machine without audio stays silent and the challenge goes on. */
export function play(name: keyof typeof TUNES) {
  if (muted) return
  try {
    context ??= new AudioContext()
    void context.resume()
    const { type, notes, length } = TUNES[name]
    notes.forEach((pitch, i) => {
      const from = context!.currentTime + i * length
      const tone = new OscillatorNode(context!, { type, frequency: pitch })
      const volume = new GainNode(context!, { gain: 0.16 })
      volume.gain.setValueAtTime(0.16, from)
      volume.gain.exponentialRampToValueAtTime(0.001, from + length)
      tone.connect(volume).connect(context!.destination)
      tone.start(from)
      tone.stop(from + length)
    })
  } catch {
    // no audio here
  }
}
