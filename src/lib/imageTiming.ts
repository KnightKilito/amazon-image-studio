export function createDownloadTimer(clock: () => number = () => performance.now()) {
  let active = 0, started = 0, elapsed = 0
  return {
    start() {
      if (active++ === 0) started = clock()
      let stopped = false
      return () => {
        if (stopped) return
        stopped = true
        if (--active === 0) elapsed += Math.max(0, clock() - started)
      }
    },
    elapsed() { return Math.max(0, elapsed + (active ? clock() - started : 0)) },
  }
}
const timers = new WeakMap<AbortSignal, ReturnType<typeof createDownloadTimer>>()
export function registerDownloadTimer(signal: AbortSignal) {
  const timer = createDownloadTimer(); timers.set(signal, timer); return timer
}
export function inheritDownloadTimer(parent: AbortSignal | undefined, child: AbortSignal) {
  const timer = parent && timers.get(parent)
  if (timer) timers.set(child, timer)
}
export function startImageDownload(signal?: AbortSignal) { return signal && timers.get(signal)?.start() }
export function formatImageTiming(ms: number | null | undefined) {
  if (ms == null || !Number.isFinite(ms)) return '未记录'
  const seconds = Math.floor(Math.max(0, ms) / 1000)
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
}
