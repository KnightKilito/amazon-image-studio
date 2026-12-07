import { useRef, useState } from 'react'
export default function NoteSortHandle({ id, title, ids, move, disabled }: { id: string; title: string; ids: string[]; move: (source: string, target: string, after: boolean) => void; disabled: boolean }) {
  const active = useRef(false), target = useRef<{ id: string; after: boolean } | null>(null)
  const [dragging, setDragging] = useState(false)
  const reset = () => { active.current=false; target.current=null; setDragging(false) }
  return <button type="button" aria-label={`排序笔记 ${title}`} title={disabled ? '清空搜索后可排序' : '拖动排序，也可按上下方向键'} disabled={disabled} className={`touch-none shrink-0 cursor-grab rounded-lg p-1.5 text-gray-400 hover:bg-blue-100 hover:text-blue-600 focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-30 ${dragging ? 'bg-blue-100 text-blue-600' : ''}`}
    onPointerDown={e=>{if(e.button!==0)return;e.preventDefault();e.currentTarget.focus();e.currentTarget.setPointerCapture(e.pointerId);active.current=true;setDragging(true)}}
    onPointerMove={e=>{if(!active.current)return;const row=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>('[data-note-id]');const list=e.currentTarget.closest('[data-note-list]');if(!row||!list?.contains(row)){target.current=null;return}const rect=row.getBoundingClientRect();target.current={id:row.dataset.noteId!,after:e.clientY>rect.top+rect.height/2}}}
    onPointerUp={e=>{if(active.current&&target.current)move(id,target.current.id,target.current.after);reset();if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId)}} onPointerCancel={reset} onLostPointerCapture={reset}
    onKeyDown={e=>{if(e.key==='Escape'){reset();return}if(!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();const other=ids[ids.indexOf(id)+(e.key==='ArrowUp'?-1:1)];if(other)move(id,other,e.key==='ArrowDown')}}>
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor">{[4,8,12].flatMap(y=>[5,11].map(x=><circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" />))}</svg>
  </button>
}
