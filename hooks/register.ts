import type { Register } from 'claude-code'
import { SYSTEM } from './rules'

// Rewrites what you type into a brief worth reading before it enters the session.
// The model still gets his own words, as context the transcript never shows.
// Start a prompt with "!" to send it exactly as typed.

const RAW_PREFIX = '!'
const MIN_WORDS = 6
const FROM_A_PERSON = new Set(['composer', 'bridge', 'sdk'])


const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length

export const register: Register = on => {
  on('prompt.submit', async ($, e, next) => {
    const fromPerson = FROM_A_PERSON.has(e.origin.kind)
    if (e.command || e.isMeta || !fromPerson) return next(e)

    const typed = e.text.trim()
    if (typed.startsWith(RAW_PREFIX)) return next({ ...e, text: typed.slice(RAW_PREFIX.length).trimStart() })
    if (wordCount(typed) < MIN_WORDS) return next(e)

    const r = await $.model
      .complete({ model: 'sonnet', system: SYSTEM, prompt: typed, effort: 'low', maxTokens: 2000, timeoutMs: 25000 })
      .catch(() => null)
    const rewritten = r?.isAnswered ? r.text.trim() : ''
    if (!rewritten) {
      $.ui.toast('prompt-pro: sent as typed (the rewrite did not come back)')
      return next(e)
    }

    const original = `The user's original words, before prompt-pro rewrote them. If the rewrite and these disagree, these win:\n\n${typed}`
    return next({ ...e, text: rewritten, context: [...(e.context ?? []), original] })
  })
}
