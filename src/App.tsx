import { useEffect, useSyncExternalStore } from 'react'
import { CATEGORIES } from './challenges/registry'
import { Home } from './home/Home'
import { useProgress } from './progress/useProgress'
import { ChallengeShell } from './shell/ChallengeShell'
import { Heading } from './shell/Heading'
import { TopBar } from './shell/TopBar'

// The address after # is the screen, so the phone's back button works, also from file://.
const watchHash = (notify: () => void) => {
  addEventListener('hashchange', notify)
  return () => removeEventListener('hashchange', notify)
}

export function App() {
  const hash = useSyncExternalStore(watchHash, () => location.hash)
  const game = useProgress()
  const [, categoryId, number] = hash.split('/')
  const category = CATEGORIES.find((c) => c.id === categoryId && c.Menu)
  const index = Number(number) - 1
  const challenge = category?.challenges[index]
  const { start } = game

  useEffect(() => {
    if (challenge) start()
  }, [challenge, start])

  function screen() {
    if (!category?.Menu) return <Home progress={game.progress} onReset={game.reset} />
    const home = `#/${category.id}`
    if (challenge) {
      return (
        <ChallengeShell
          key={challenge.id}
          challenge={challenge}
          back={home}
          next={category.challenges[index + 1] ? `${home}/${index + 2}` : home}
          onFinish={(errors) => game.finish(challenge.id, errors)}
          onSkip={() => game.skip(challenge.id)}
        />
      )
    }
    return (
      <main className="flex flex-1 flex-col pb-3">
        <Heading title={category.title} back="#/" />
        <div className="flex min-h-[430px] flex-1 px-1.5 sm:px-6">
          <category.Menu
            challenges={category.challenges}
            isDone={(id) => game.progress.results[id]?.status === 'done'}
            onOpen={(i) => (location.hash = `${home}/${i + 1}`)}
          />
        </div>
      </main>
    )
  }

  return (
    <div className="flex min-h-dvh flex-col bg-mat-deep">
      <TopBar progress={game.progress} />
      {screen()}
    </div>
  )
}
