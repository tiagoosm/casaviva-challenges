export type Part = {
  id: string
  text: string
  /** Set on scam signs only: what is hidden underneath, and why it matters. */
  under?: string
  why?: string
}

/** Fictional message. `.example` addresses can never belong to anyone. */
export const PARTS: Part[] = [
  { id: 'from', text: 'Loja GameLua', under: 'premio@x7-gratis.example', why: 'O nome parece da loja, mas o endereço é de outro lugar.' },
  { id: 'subject', text: 'Você ganhou 10.000 moedas!', under: 'Você não entrou em nenhum sorteio.', why: 'Prêmio que ninguém pediu serve para chamar atenção.' },
  { id: 'date', text: 'Hoje, 14:20' },
  { id: 'hello', text: 'Oi, tudo bem?' },
  { id: 'hurry', text: 'Responda em 10 minutos ou perde tudo!', under: 'Pressa para você não pensar.', why: 'Golpe quase sempre tem pressa.' },
  { id: 'link', text: 'Pegue aqui: gamelua.example', under: 'Leva para: pega-senha.example', why: 'O link mostra um endereço e abre outro.' },
  { id: 'password', text: 'Mande sua senha para confirmar.', under: 'Loja de verdade nunca pede senha.', why: 'Quem tem sua senha entra na sua conta.' },
  { id: 'bye', text: 'Bom fim de semana!' },
]

export const SIGNS = PARTS.filter((p) => p.under)

export const allFound = (found: string[]) => SIGNS.every((s) => found.includes(s.id))
