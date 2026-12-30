export type Token = { kind: 'tag' | 'attr' | 'value' | 'text'; text: string }

const PARTS = /(?<tag><\/?[a-z]+\d?|>)|(?<value>"[^"<>]*"?)|(?<attr>[a-z]+(?=[=:]))/g

/** Splits a line of HTML or CSS into coloured pieces. The line may stop in the middle of a value, where a block goes. */
export function tokens(code: string): Token[] {
  const found: Token[] = []
  let end = 0
  for (const match of code.matchAll(PARTS)) {
    if (match.index > end) found.push({ kind: 'text', text: code.slice(end, match.index) })
    const { tag, value } = match.groups!
    found.push({ kind: tag ? 'tag' : value ? 'value' : 'attr', text: match[0] })
    end = match.index + match[0].length
  }
  if (end < code.length) found.push({ kind: 'text', text: code.slice(end) })
  return found
}
