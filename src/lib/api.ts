import { getActiveApiProfile, getCustomProviderDefinition } from './apiProfiles'
import { requestProfile } from './platform'
import { registerDownloadTimer } from './imageTiming'
import { callFalAiImageApi } from './falAiImageApi'
import { callOpenAICompatibleImageApi } from './openaiCompatibleImageApi'
import { appendOutputResolutionToPrompt, type CallApiOptions, type CallApiResult } from './imageApiShared'

export type { CallApiOptions, CallApiResult } from './imageApiShared'
export { normalizeBaseUrl } from './devProxy'

export async function callImageApi(opts: CallApiOptions): Promise<CallApiResult> {
  const profile = requestProfile('image', getActiveApiProfile(opts.settings))
  const prompt = appendOutputResolutionToPrompt(opts.prompt, opts.params.size)
  const controller = new AbortController()
  const abort = () => controller.abort(opts.signal?.reason)
  if (opts.signal?.aborted) abort()
  else opts.signal?.addEventListener('abort', abort, { once: true })
  const signal = controller.signal
  const timer = registerDownloadTimer(signal)
  const requestOpts = { ...opts, prompt, signal }
  try {
    const result = profile.provider === 'fal'
      ? await callFalAiImageApi(requestOpts, profile)
      : await callOpenAICompatibleImageApi(requestOpts, profile, getCustomProviderDefinition(opts.settings, profile.provider))
    return { ...result, downloadElapsedMs: timer.elapsed() }
  } finally { opts.signal?.removeEventListener('abort', abort) }
}
