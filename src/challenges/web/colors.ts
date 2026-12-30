export type Color = { id: string; name: string; hex: string }
export type Page = { background: string; color: string }

export const INK = '#1c2430'
export const COLORS: Color[] = [
  { id: 'white', name: 'branco', hex: '#ffffff' },
  { id: 'gold', name: 'dourado', hex: '#ffd700' },
  { id: 'tomato', name: 'vermelho', hex: '#ff6347' },
  { id: 'navy', name: 'azul-escuro', hex: '#000080' },
  { id: 'black', name: 'preto', hex: '#000000' },
]
export const colorOf = (id: string) => COLORS.find((c) => c.id === id)!

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const part = parseInt(hex.slice(at, at + 2), 16) / 255
    return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export function contrast(a: string, b: string) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (light + 0.05) / (dark + 0.05)
}

export const readable = (page: Page) => contrast(colorOf(page.background).hex, colorOf(page.color).hex) >= 4.5
export const verdict = (page: Page): 'day' | 'hidden' | 'right' =>
  page.background !== 'navy' ? 'day' : readable(page) ? 'right' : 'hidden'
