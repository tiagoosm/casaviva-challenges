import { useSyncExternalStore } from 'react'

const wide = matchMedia('(min-width: 1024px)')
const watchWide = (notify: () => void) => {
  wide.addEventListener('change', notify)
  return () => wide.removeEventListener('change', notify)
}

export const useWide = () => useSyncExternalStore(watchWide, () => wide.matches)
