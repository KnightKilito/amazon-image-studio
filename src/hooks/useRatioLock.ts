import { useState } from 'react'
import { accountStorageKey } from '../lib/platform'

export function useRatioLock(dialog: 'size-picker' | 'batch-resize', fallback: boolean) {
  const key = accountStorageKey('studio.ratio-lock.' + dialog)
  const [locked, setLocked] = useState(() => {
    try {
      const value = window.localStorage.getItem(key)
      return value === '1' ? true : value === '0' ? false : fallback
    } catch { return fallback }
  })
  const remember = (next: boolean) => {
    setLocked(next)
    try { window.localStorage.setItem(key, next ? '1' : '0') } catch { /* Still works in memory when storage is unavailable. */ }
  }
  return [locked, remember] as const
}
