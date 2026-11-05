import { useEffect, useId, useRef, type ReactNode } from 'react'
import { useCloseOnEscape } from '../hooks/useCloseOnEscape'
import { CloseIcon } from './icons'

/** Native top layer keeps the underlying settings inert and retains its scroll position. */
export default function UserConfigurationDialog({ title, subtitle, busy, onClose, children, footer }: { title: string; subtitle: string; busy: boolean; onClose: () => void; children: ReactNode; footer: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useCloseOnEscape(true, onClose)
  useEffect(() => {
    const dialog = ref.current!
    const previous = document.activeElement as HTMLElement | null
    dialog.showModal()
    return () => { dialog.close(); if (previous?.isConnected) previous.focus({ preventScroll: true }) }
  }, [])
  return <dialog ref={ref} aria-labelledby={titleId} aria-modal="true" onCancel={e => e.preventDefault()} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl flex-col overflow-hidden rounded-3xl border border-gray-200/70 bg-white p-0 text-gray-800 shadow-2xl open:flex backdrop:bg-black/35 backdrop:backdrop-blur-sm dark:border-white/10 dark:bg-gray-900 dark:text-gray-100">
    <header className="flex shrink-0 items-start justify-between gap-4 border-b border-gray-100 px-5 py-4 dark:border-white/10"><div className="min-w-0"><h3 id={titleId} className="truncate text-base font-semibold">{title}</h3><p className="mt-1 text-xs text-gray-400">{subtitle}</p></div><button type="button" autoFocus disabled={busy} onClick={onClose} aria-label="关闭用户配置" className="rounded-full p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-40 dark:hover:bg-white/10 dark:hover:text-white"><CloseIcon className="h-5 w-5" /></button></header>
    <div data-testid="user-config-scroll" className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-5 custom-scrollbar sm:p-6">{children}</div>
    <footer className="shrink-0 border-t border-gray-100 bg-gray-50/70 px-5 py-4 dark:border-white/10 dark:bg-white/[0.02]">{footer}</footer>
  </dialog>
}
