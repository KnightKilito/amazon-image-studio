import { describe, expect, it } from 'vitest'
import { createEmptyListingCopyResult } from './listingCopy'
import { listingCopyHomeText, mergeListingCopySection, useListingHomeTransfer } from './listingCopyActions'

describe('listing copy actions', () => {
  it.each(['title', 'bullets', 'description'] as const)('only replaces %s fields, without mutating source', section => {
    const old = createEmptyListingCopyResult(), next = createEmptyListingCopyResult()
    next.itemName.en = 'New title'; next.itemHighlight.en = 'New highlight'; next.titleAnalysis = 'New analysis'
    next.bullets[0].en = 'New bullet'; next.longDescription.en = 'New description'; next.backendSearchTerms.en = 'Do not replace'
    const before = JSON.stringify(old)
    const merged = mergeListingCopySection(old, next, section)
    expect(merged.itemName.en).toBe(section === 'title' ? 'New title' : '')
    expect(merged.bullets[0].en).toBe(section === 'bullets' ? 'New bullet' : '')
    expect(merged.longDescription.en).toBe(section === 'description' ? 'New description' : '')
    expect(merged.backendSearchTerms).toBe(old.backendSearchTerms)
    expect(JSON.stringify(old)).toBe(before)
  })
  it('sends title and bullets in English with Chinese fallback, excluding long description', () => {
    const result = createEmptyListingCopyResult()
    result.itemName = { en: 'Title', zh: '标题' }; result.itemHighlight.en = 'Highlight'
    result.bullets[0] = { en: 'First benefit', zh: '卖点' }; result.bullets[1].zh = '第二卖点'
    result.longDescription.en = 'Do not send long description'
    const transfer = listingCopyHomeText(result)
    expect(transfer.title).toBe('Title'); expect(transfer.bullets).toContain('第二卖点')
    expect(transfer.text).toContain('辅助标题：Highlight'); expect(transfer.text).not.toContain('Do not send')
  })
  it('retains pending transfer until homepage consumes it, without persistent storage', () => {
    const pending = listingCopyHomeText(createEmptyListingCopyResult())
    useListingHomeTransfer.setState({ pending })
    expect(useListingHomeTransfer.getState().pending).toEqual(pending)
    useListingHomeTransfer.setState({ pending: null })
    expect(useListingHomeTransfer.getState().pending).toBeNull()
  })
})
