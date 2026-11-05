import { create } from 'zustand'
import type { ListingCopyResult } from '../types'
export type ListingCopySection = 'title' | 'bullets' | 'description'
export function mergeListingCopySection(previous: ListingCopyResult, generated: ListingCopyResult, section: ListingCopySection): ListingCopyResult {
  if (section === 'title') return { ...previous, itemName: generated.itemName, itemHighlight: generated.itemHighlight, titleAnalysis: generated.titleAnalysis }
  if (section === 'bullets') return { ...previous, bullets: generated.bullets }
  return { ...previous, longDescription: generated.longDescription }
}
export function listingCopyHomeText(result: ListingCopyResult) {
  const title = result.itemName.en.trim() || result.itemName.zh.trim()
  const bullets = result.bullets.map(item => item.en.trim() || item.zh.trim()).filter(Boolean).map((text, index) => /^\d+\.\s*/.test(text) ? text : `${index + 1}. ${text}`).join('\n')
  const highlight = result.itemHighlight.en.trim() || result.itemHighlight.zh.trim()
  return { title, bullets, text: [`商品标题：${title}`, highlight ? `辅助标题：${highlight}` : '', `五点描述：\n${bullets}`].filter(Boolean).join('\n\n') }
}
export const useListingHomeTransfer = create<{ pending: ReturnType<typeof listingCopyHomeText> | null; planning: boolean }>(() => ({ pending: null, planning: false }))
