import type { ReactNode } from 'react'

const tones = {
  blue: 'border-blue-200/80 bg-blue-50/70 dark:border-blue-400/20 dark:bg-blue-500/[0.07]',
  emerald: 'border-emerald-200/80 bg-emerald-50/70 dark:border-emerald-400/20 dark:bg-emerald-500/[0.07]',
  violet: 'border-violet-200/80 bg-violet-50/70 dark:border-violet-400/20 dark:bg-violet-500/[0.07]',
  slate: 'border-slate-200/80 bg-slate-100/70 dark:border-slate-400/20 dark:bg-slate-500/[0.07]',
}
const badges = {
  blue: 'bg-blue-600 text-white', emerald: 'bg-emerald-600 text-white',
  violet: 'bg-violet-600 text-white', slate: 'bg-slate-600 text-white',
}
export default function ListingResultSection({ id, number, title, description, tone, actions, children }: { id: string; number: string; title: string; description: string; tone: keyof typeof tones; actions?: ReactNode; children: ReactNode }) {
  return <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-24 overflow-hidden rounded-2xl border ${tones[tone]}`}>
    <header className="flex flex-col gap-3 border-b border-black/[0.04] p-4 dark:border-white/[0.06] sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="flex items-start gap-3"><span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-semibold shadow-sm ${badges[tone]}`}>{number}</span><div><h4 id={`${id}-title`} className="text-sm font-bold text-gray-900 dark:text-gray-100">{title}</h4><p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">{description}</p></div></div>
      {actions && <div className="flex flex-wrap items-center gap-2 sm:justify-end">{actions}</div>}
    </header>
    <div className="space-y-3 p-3 sm:p-4">{children}</div>
  </section>
}
