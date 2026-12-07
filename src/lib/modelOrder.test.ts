import { describe, expect, it } from 'vitest'
import { moveModel } from './modelOrder'
describe('model recommendation order', () => {
  it('moves up/down using insertion positions without mutating source', () => {
    const source=['a','b','c','d']
    expect(moveModel(source,'d','a')).toEqual(['d','a','b','c'])
    expect(moveModel(source,'a','d',true)).toEqual(['b','c','d','a'])
    expect(moveModel(source,'b','c')).toEqual(source)
    expect(moveModel(source,'b','c',true)).toEqual(['a','c','b','d'])
    expect(source).toEqual(['a','b','c','d'])
  })
  it('ignores invalid and same-target drops', () => {
    const values=['a','b']
    expect(moveModel(values,'x','b')).toBe(values)
    expect(moveModel(values,'a','a')).toBe(values)
    expect(moveModel(values,'a','x')).toBe(values)
  })
})
