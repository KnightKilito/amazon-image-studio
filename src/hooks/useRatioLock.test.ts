import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, expect, it, vi } from 'vitest'
import { useRatioLock } from './useRatioLock'

afterEach(() => vi.unstubAllGlobals())

it('remembers both toggle directions after remount without changing the other dialog', () => {
  const values = new Map<string, string>()
  vi.stubGlobal('window', { localStorage: { getItem: (k: string) => values.get(k), setItem: (k: string, v: string) => values.set(k, v) } })
  let toggle!: (next: boolean) => void
  function Probe({ batch }: { batch: boolean }) {
    const [locked, remember] = useRatioLock(batch ? 'batch-resize' : 'size-picker', !batch)
    toggle = remember
    return String(locked)
  }
  const open = (batch: boolean) => renderToStaticMarkup(createElement(Probe, { batch }))
  expect(open(false)).toBe('true')
  toggle(false)
  expect(open(false)).toBe('false')
  expect(open(true)).toBe('false')
  toggle(true)
  expect(open(true)).toBe('true')
  expect(open(false)).toBe('false')
})
