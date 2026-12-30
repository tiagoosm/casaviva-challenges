let context: AudioContext | null = null
let busyUntil = 0

/** Browsers only allow sound that starts from a tap, so this is called on one. */
export function wakeSound() {
  try {
    context ??= new AudioContext()
    void context.resume().catch(() => {})
  } catch {
    context = null // no sound on this computer: the buzzer still moves
  }
}

/** Two alternating tones, like a small alarm. */
export function beep(seconds: number) {
  if (!context) return
  const now = context.currentTime
  if (now < busyUntil) return
  busyUntil = now + seconds
  const tone = context.createOscillator()
  const volume = context.createGain()
  tone.type = 'square'
  for (let t = 0; t < seconds; t += 0.2) tone.frequency.setValueAtTime(Math.round(t / 0.2) % 2 ? 740 : 988, now + t)
  volume.gain.setValueAtTime(0.05, now)
  volume.gain.setValueAtTime(0, now + seconds)
  tone.connect(volume).connect(context.destination)
  tone.start(now)
  tone.stop(now + seconds)
}

export function hush() {
  void context?.close().catch(() => {})
  context = null
  busyUntil = 0
}
