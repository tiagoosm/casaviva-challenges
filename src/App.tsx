import { useEffect, useSyncExternalStore } from 'react'
import { CATEGORIES } from './challenges/registry'
import { Finish } from './finish/Finish'
import { Home } from './home/Home'
import { Monitor } from './monitor/Monitor'
import { doneCount } from './progress/progress'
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
  const challenge = category?.steps[Number(number) - 1]
  const { start } = game
  const ids = CATEGORIES.flatMap((c) => c.steps.map((s) => s.id))
  const allDone = doneCount(game.progress, ids) === ids.length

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
            next={allDone ? '#/fim' : `#/${category.id}`}
            clock={clock}
            onFinish={() => game.finish(challenge.id)}
            onSkip={() => game.skip(challenge.id)}
          />
        </div>
      ) : categoryId === 'fim' ? (
        <Finish progress={game.progress} />
      ) : categoryId === 'monitor' ? (
        <Monitor progress={game.progress} onMark={game.mark} onReset={game.reset} />
      ) : (
        <Home chosen={category} progress={game.progress} clock={clock} onReset={game.reset} />
      )}
    </div>
  )
}
