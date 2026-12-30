export const BLOCKS = ['title', 'art', 'text'] as const
export type Block = (typeof BLOCKS)[number]
/** The gap where each tag sits: gap 0 is before the first block, gap 3 after the last. */
export type Tags = { open: number | null; close: number | null }

const closes = ({ open, close }: Tags) => open !== null && close !== null && close >= open

/** The page as a browser builds it: an open button swallows everything up to its closing tag. */
export function split(tags: Tags): { before: Block[]; inside: Block[] | null; after: Block[] } {
  if (tags.open === null) return { before: [...BLOCKS], inside: null, after: [] }
  const end = closes(tags) ? tags.close! : BLOCKS.length
  return { before: BLOCKS.slice(0, tags.open), inside: BLOCKS.slice(tags.open, end), after: BLOCKS.slice(end) }
}

export function verdict(tags: Tags) {
  if (tags.open === null) return 'stray'
  if (tags.close === null) return 'unclosed'
  if (tags.close < tags.open) return 'early'
  return tags.close > tags.open ? 'swallows' : 'right'
}
