import { describe, expect, it } from 'vitest'
import {
  estimateResizedImageByteSize,
  formatImageFileSize,
  getDataUrlByteSize,
  getImageResizePlan,
  getLockedResizeCompanionDimension,
} from './imageResizing'

describe('image resizing', () => {
  it('fits each source inside a target box without changing its aspect ratio', () => {
    expect(getImageResizePlan(1600, 900, { width: 800, height: 800, mode: 'contain' })).toMatchObject({
      targetWidth: 800,
      targetHeight: 450,
      proportional: true,
    })
    expect(getImageResizePlan(900, 1600, { width: 800, height: 800, mode: 'contain' })).toMatchObject({
      targetWidth: 450,
      targetHeight: 800,
      proportional: true,
    })
  })

  it('uses the exact requested dimensions in stretch mode', () => {
    expect(getImageResizePlan(1600, 900, { width: 1000, height: 1000, mode: 'stretch' })).toMatchObject({
      targetWidth: 1000,
      targetHeight: 1000,
      proportional: false,
    })
  })

  it.each([
    [1200, 1600, 0, 200],
    [1600, 1200, 200, 0],
    [1200, 1200, 0, 0],
  ])('center crops %i×%i to an exact square without stretching', (w,h,x,y) => {
    expect(getImageResizePlan(w,h,{ width:1200,height:1200,mode:'cover' })).toMatchObject({
      targetWidth:1200,targetHeight:1200,crop:{x,y,width:1200,height:1200},proportional:true,
    })
  })

  it('allows shrinking and enlarging while enforcing browser-safe limits', () => {
    expect(getImageResizePlan(400, 300, { width: 800, height: 600, mode: 'contain' }).targetWidth).toBe(800)
    expect(() => getImageResizePlan(400, 300, { width: 20000, height: 600, mode: 'stretch' })).toThrow('单边不能超过')
    expect(() => getImageResizePlan(400, 300, { width: 10000, height: 10000, mode: 'stretch' })).toThrow('6400 万像素')
  })

  it('reads base64 byte sizes and scales estimates by pixels, format, and quality', () => {
    const source = `data:image/png;base64,${'A'.repeat(4000)}`
    expect(getDataUrlByteSize(source)).toBe(3000)
    const plan = getImageResizePlan(100, 100, { width: 200, height: 200, mode: 'stretch' })
    const png = estimateResizedImageByteSize(source, plan, 'png', 100)
    const jpegHigh = estimateResizedImageByteSize(source, plan, 'jpeg', 90)
    const jpegLow = estimateResizedImageByteSize(source, plan, 'jpeg', 40)
    expect(png).toBe(12000)
    expect(jpegHigh).toBeLessThan(png)
    expect(jpegLow).toBeLessThan(jpegHigh)
  })

  it('formats display sizes for batch totals', () => {
    expect(formatImageFileSize(900)).toBe('900 B')
    expect(formatImageFileSize(1536)).toBe('1.5 KB')
    expect(formatImageFileSize(2.5 * 1024 * 1024)).toBe('2.5 MB')
  })

  it('keeps the target box aspect ratio when width or height changes', () => {
    expect(getLockedResizeCompanionDimension('width', 1600, 4 / 3)).toBe(1200)
    expect(getLockedResizeCompanionDimension('height', 900, 16 / 9)).toBe(1600)
    expect(getLockedResizeCompanionDimension('width', 0, 4 / 3)).toBe(0)
  })
})
