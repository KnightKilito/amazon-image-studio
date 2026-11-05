import { useState } from 'react'
import { EyeIcon } from './icons'

export default function ApiKeyInput({ value, existing, disabled, className, onChange, onCommit, onReveal }: { value: string; existing?: boolean; disabled?: boolean; className: string; onChange: (value: string) => void; onCommit: (value: string) => void; onReveal?: () => Promise<string> }) {
  const [visible, setVisible] = useState(false), [revealed, setRevealed] = useState(''), [loading, setLoading] = useState(false), [error, setError] = useState('')
  return <div><div className="relative"><input aria-label="API Key" className={`${className} pr-12`} type={visible ? 'text' : 'password'} value={value || (visible ? revealed : '')} disabled={disabled || loading} autoComplete="new-password" placeholder={existing ? '********' : 'sk-...'} onChange={e => { setRevealed(''); onChange(e.target.value) }} onBlur={() => onCommit(value.trim())} />
    <button type="button" aria-label={visible ? '隐藏 API Key' : '显示 API Key'} title={visible ? '隐藏' : '显示'} aria-pressed={visible} disabled={disabled || loading} onMouseDown={e => e.preventDefault()} onClick={async () => {
      setError('')
      if (visible) { setVisible(false); setRevealed(''); return }
      if (!value && existing && onReveal) {
        setLoading(true)
        try { setRevealed(await onReveal()); setVisible(true) } catch (e) { setError(e instanceof Error ? e.message : '暂时无法读取 Key，请重试') } finally { setLoading(false) }
      } else setVisible(true)
    }} className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-blue-500 disabled:opacity-40 dark:hover:bg-white/10">
      {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> : <span className="relative"><EyeIcon className="h-4 w-4" />{visible && <span className="absolute left-0 top-1/2 h-px w-4 -rotate-45 bg-current" />}</span>}
    </button></div>{error && <p role="alert" className="mt-2 text-xs text-red-500">{error}</p>}</div>
}
