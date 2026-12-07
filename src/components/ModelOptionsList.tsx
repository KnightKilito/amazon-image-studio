import { useRef, useState } from 'react'
import { moveModel } from '../lib/modelOrder'
import { SETTINGS_INPUT, SETTINGS_CARD, SETTINGS_PRIMARY } from './ApiProfileEditor'

export default function ModelOptionsList({ title, values, change }: { title: string; values: string[]; change: (values: string[]) => void }) {
  const [draft, setDraft] = useState('')
  const [source, setSource] = useState<string | null>(null)
  const [target, setTarget] = useState<{ value: string; after: boolean } | null>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const dropRef = useRef<typeof target>(null)
  const sourceRef = useRef<string | null>(null)
  const reset = () => { sourceRef.current = null; dropRef.current = null; setSource(null); setTarget(null) }
  const add = () => { const value = draft.trim(); if (value && !values.includes(value)) change([...values, value]); setDraft('') }
  return <section className={SETTINGS_CARD}><h4 className="mb-3 text-sm text-gray-700 dark:text-gray-200">{title}</h4>
    <div className="flex gap-2"><input aria-label={title} className={SETTINGS_INPUT} value={draft} onChange={e => setDraft(e.target.value)} placeholder="输入模型 ID" onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); add() } }} /><button type="button" className={`${SETTINGS_PRIMARY} shrink-0 whitespace-nowrap`} onClick={add}>新增</button></div>
    <ul ref={listRef} aria-label={`${title}排序列表`} className="mt-3 space-y-2">{values.map((value, index) => <li key={value} data-model={value} className={`relative flex items-center gap-2 rounded-xl border px-2 py-2 text-sm text-gray-700 transition-colors dark:text-gray-200 ${source === value ? 'border-blue-300 bg-blue-50 dark:border-blue-400/40 dark:bg-blue-500/10' : 'border-transparent bg-gray-50/70 dark:bg-white/[0.03]'}`}>
      {target?.value === value && source !== value && <span aria-hidden="true" className={`pointer-events-none absolute inset-x-1 h-0.5 rounded bg-blue-500 ${target.after ? '-bottom-1' : '-top-1'}`} />}
      <button type="button" aria-label={`拖动排序 ${value}`} title="拖动排序；也可聚焦后按上下方向键" aria-pressed={source === value} className="touch-none rounded-lg p-2 text-gray-400 outline-none hover:bg-gray-100 hover:text-blue-500 focus-visible:ring-2 focus-visible:ring-blue-400 active:cursor-grabbing dark:hover:bg-white/10 cursor-grab"
        onPointerDown={e => { if (e.button !== 0) return; e.preventDefault(); e.currentTarget.focus(); e.currentTarget.setPointerCapture(e.pointerId); sourceRef.current=value; setSource(value) }}
        onPointerMove={e => {
          if (sourceRef.current !== value) return
          const row = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLLIElement>('li[data-model]')
          if (!row || !listRef.current?.contains(row)) { dropRef.current=null; setTarget(null); return }
          const rect = row.getBoundingClientRect()
          const next = { value: row.dataset.model!, after: e.clientY > rect.top + rect.height / 2 }
          dropRef.current=next; setTarget(next)
        }}
        onPointerUp={e => { const drop=dropRef.current; if (sourceRef.current === value && drop) change(moveModel(values,value,drop.value,drop.after)); reset(); if(e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId) }}
        onPointerCancel={reset} onLostPointerCapture={reset}
        onKeyDown={e => { if(e.key==='Escape') { reset(); return } if(e.key!=='ArrowUp' && e.key!=='ArrowDown') return; e.preventDefault(); const other=values[index+(e.key==='ArrowUp'?-1:1)]; if(other) change(moveModel(values,value,other,e.key==='ArrowDown')) }}>
        <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor">{[4,8,12].flatMap(y=>[5,11].map(x=><circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" />))}</svg>
      </button><span className="w-4 shrink-0 text-center font-mono text-[10px] text-gray-400">{index+1}</span><span className="min-w-0 flex-1 break-all">{value}</span><button type="button" className="shrink-0 px-2 text-xs text-red-500 hover:text-red-600" onClick={() => { reset(); change(values.filter(v=>v!==value)) }}>删除</button>
    </li>)}</ul>
    <p className="mt-2 text-xs leading-relaxed text-gray-400">拖动左侧手柄调整顺序（支持触屏和上下方向键）。点击“保存站点设置”后，下拉框按此顺序展示；用户仍可手填模型。</p>
  </section>
}
