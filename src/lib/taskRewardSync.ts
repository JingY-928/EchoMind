import { listJoinedTasks } from './campusTasksApi'
import { awardEchoPointsForTask, getTinySkinState, type TinySkinState } from './tinySkinStore'

export function syncJoinedTaskRewards(): TinySkinState {
  let latestState = getTinySkinState()

  for (const task of listJoinedTasks()) {
    const result = awardEchoPointsForTask(task.id, task.points)
    if (result.awarded) {
      latestState = result.state
    }
  }

  return latestState
}
