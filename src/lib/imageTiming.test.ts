import { describe, expect, it } from 'vitest'
import { createDownloadTimer, formatImageTiming } from './imageTiming'
describe('image download wall-clock timing', () => {
  it('counts union of concurrent downloads and separate intervals', () => {
    let now=0; const timer=createDownloadTimer(()=>now)
    expect(timer.elapsed()).toBe(0)
    const a=timer.start(); now=10; const b=timer.start(); now=20; a(); now=30; b(); b()
    expect(timer.elapsed()).toBe(30)
    now=50; const c=timer.start(); now=60; c()
    expect(timer.elapsed()).toBe(40)
  })
  it('formats unknown, zero and minute durations without inventing measurements', () => {
    expect(formatImageTiming(undefined)).toBe('未记录')
    expect(formatImageTiming(0)).toBe('00:00')
    expect(formatImageTiming(65000)).toBe('01:05')
  })
})
