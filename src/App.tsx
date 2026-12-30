import { useEffect, useSyncExternalStore } from 'react'
import { CATEGORIES } from './challenges/registry'
import { isPlayable } from './challenges/types'
import { Home } from './home/Home'
import { useProgress } from './progress/useProgress'
import { ChallengeShell } from './shell/ChallengeShell'
import { Clock } from './shell/Clock'

// The address after # is the screen, so the phone's back button works, also from file://.
const watchHash = (notify: () => void) => {
  addEventListener('hashchange', notify)
  return () => removeEventListener('hashchange', notify)
}

export function App() {
  const hash = useSyncExternalStore(watchHash, () => location.hash)
  const game = useProgress()
  const [, categoryId, number] = hash.split('/')
  const category = CATEGORIES.find((c) => c.id === categoryId)
  const step = category?.steps[Number(number) - 1]
  const challenge = step && isPlayable(step) ? step : undefined
  const { start } = game

  useEffect(() => {
    if (challenge) start()
  }, [challenge, start])

  const clock = <Clock progress={game.progress} />
  return (
    <div className="flex min-h-dvh flex-col">
      {category && challenge ? (
        <div className={`flex flex-1 flex-col look-${CATEGORIES.indexOf(category)}`}>
          <ChallengeShell
            key={challenge.id}
            challenge={challenge}
            back={`#/${category.id}`}
            clock={clock}
            onFinish={() => game.finish(challenge.id)}
            onSkip={() => game.skip(challenge.id)}
          />
        </div>
      ) : (
        <Home chosen={category} progress={game.progress} clock={clock} onReset={game.reset} />
      )}
    </div>
  )
}
