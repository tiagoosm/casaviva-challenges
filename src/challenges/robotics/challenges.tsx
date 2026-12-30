import type { ChallengeProps } from '../types'
import { TASKS } from './tasks'
import { Workbench } from './Workbench'

export const LightChallenge = (props: ChallengeProps) => <Workbench task={TASKS.light} {...props} />
export const ResistorChallenge = (props: ChallengeProps) => <Workbench task={TASKS.resistor} {...props} />
export const RepairChallenge = (props: ChallengeProps) => <Workbench task={TASKS.repair} {...props} />
export const TrafficChallenge = (props: ChallengeProps) => <Workbench task={TASKS.traffic} {...props} />
export const AlarmChallenge = (props: ChallengeProps) => <Workbench task={TASKS.alarm} {...props} />
