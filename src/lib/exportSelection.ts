import type { TaskRecord } from '../types'
import { getTaskHistoryCategory } from './taskHistory'
export const EXPORT_CATEGORIES = [
  ['notes', '文字笔记'], ['imageProfiles', '生图 API 配置'], ['plannerProfiles', '策划 API 配置'],
  ['listing', 'Listing 策划、文案及生图历史'], ['aplus', 'A+ 策划及生图历史'], ['editor', '图片编辑历史'],
  ['other', '其他生图 / Agent 历史'], ['config', '完整配置（含两类 API 和偏好）'],
] as const
export type ExportCategory = typeof EXPORT_CATEGORIES[number][0]
export const CLEAR_HISTORY = [
  ['listingPlan','Listing 图策划历史'], ['aplusPlan','A+ 图策划历史'], ['copy','Listing 文案历史版本'],
  ['listing','Listing 生图历史'], ['aplus','A+ 生图历史'], ['editor','图片编辑历史'], ['other','其他生图 / Agent 历史'],
] as const
export type HistoryKind = typeof CLEAR_HISTORY[number][0]
export function archiveDate(timestamp: number): Date {
  const min = new Date(1980, 0, 1).getTime(), max = new Date(2099, 11, 31, 23, 59, 58).getTime()
  return new Date(Math.min(max, Math.max(min, Number.isFinite(timestamp) ? timestamp : min)))
}
export function taskExportCategory(task: TaskRecord): ExportCategory {
  const workflow = getTaskHistoryCategory(task).workflow
  return workflow === 'amazon-listing' ? 'listing' : workflow === 'amazon-aplus' ? 'aplus' : workflow === 'image-edit' ? 'editor' : 'other'
}
