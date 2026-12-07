import { useEffect, useState } from 'react'
import { buildClearEstimate } from '../store'
import type { HistoryKind } from '../lib/exportSelection'

const format = (bytes: number) => bytes === 0 ? '0 B' : bytes < 1024 ? `${bytes} B` : bytes < 1048576 ? `${(bytes/1024).toFixed(1)} KB` : `${(bytes/1048576).toFixed(1)} MB`
export default function ClearSpaceEstimate({ histories, config, revision }: { histories:HistoryKind[]; config:boolean; revision:number }) {
  const [estimate,setEstimate]=useState<Awaited<ReturnType<typeof buildClearEstimate>> | null>(null)
  const [usage,setUsage]=useState<number>(), [failed,setFailed]=useState(false), [retry,setRetry]=useState(0)
  useEffect(()=>{
    let active=true
    setEstimate(null); setUsage(undefined); setFailed(false)
    void navigator.storage?.estimate?.().then(info=>{if(active)setUsage(info.usage)}).catch(()=>{})
    void buildClearEstimate().then(fn=>{if(active)setEstimate(()=>fn)}).catch(()=>{if(active)setFailed(true)})
    return ()=>{active=false}
  },[revision,retry])
  return <div className="rounded-xl bg-gray-50 px-3 py-2.5 text-xs leading-6 text-gray-600 dark:bg-white/[0.04] dark:text-gray-300">
    <div>本站在此浏览器已用：{usage==null?'暂无统计':format(usage)} · 所选数据预计可释放：<strong>{estimate?format(estimate(histories,config)):failed?'暂无法估算':'估算中…'}</strong> <button type="button" className="ml-2 text-blue-500" onClick={()=>setRetry(n=>n+1)}>刷新估算</button></div>
    <p className="text-gray-500">站点总量含其他账号和缓存；可释放量按当前账号的记录、图片和缩略图估算，共享图片不重复计入。实际磁盘回收量由浏览器决定。</p>
  </div>
}
