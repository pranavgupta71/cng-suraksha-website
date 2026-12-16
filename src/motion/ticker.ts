/**
 * One passive scroll listener and one requestAnimationFrame for the whole page.
 * All reads run before all writes, so scenes never force a second layout.
 */
export interface TickerTask {
  read: () => void
  write: () => void
}

const tasks = new Set<TickerTask>()
let frame = 0

function run() {
  frame = 0
  for (const task of tasks) task.read()
  for (const task of tasks) task.write()
}

export function requestTick() {
  if (!frame) frame = requestAnimationFrame(run)
}

export function addTickerTask(task: TickerTask): () => void {
  if (tasks.size === 0) {
    window.addEventListener('scroll', requestTick, { passive: true })
    window.addEventListener('resize', requestTick, { passive: true })
  }
  tasks.add(task)
  requestTick()
  return () => {
    tasks.delete(task)
    if (tasks.size > 0) return
    window.removeEventListener('scroll', requestTick)
    window.removeEventListener('resize', requestTick)
    cancelAnimationFrame(frame)
    frame = 0
  }
}
