const TOKENS = /("[^"]*"|\b(?:for|in|if)\b|\b(?:range|andar|virar_direita|virar_esquerda|abrir|fechar|atravessar|verde|amarelo|vermelho)\b)/

/** Python text in the colours of a code editor. */
export const Code = ({ children }: { children: string }) => (
  <code className="py-code">
    {children.split(TOKENS).map((part, i) => (
      <span key={i} className={i % 2 === 0 ? undefined : part[0] === '"' ? 'py-text' : /^(for|in|if)$/.test(part) ? 'py-word' : 'py-call'}>
        {part}
      </span>
    ))}
  </code>
)
