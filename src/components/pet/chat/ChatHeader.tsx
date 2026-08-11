import { TinyAvatar } from '../../TinyAvatar'
import type { RecentCapsuleContext } from '../../../store/capsuleStore'

type ChatHeaderProps = {
  contextLabel: string
  recentCapsuleContext: RecentCapsuleContext | null
}

export function ChatHeader({ contextLabel, recentCapsuleContext }: ChatHeaderProps) {
  return (
    <header className="shrink-0 border-b border-[#3c3228]/[0.04] bg-[#f5f1ea]/96 px-5 py-1 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[820px] items-center gap-3">
        <div className="relative shrink-0">
          <div className="absolute inset-1 rounded-full bg-[#f6c6a8]/34 blur-xl" aria-hidden="true" />
          <TinyAvatar className="relative h-14 w-14" imageClassName="drop-shadow-[0_8px_14px_rgba(34,37,46,.12)]" size="xs" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-black text-[#1f2430]">Echo is here</h2>
            <span className="h-2 w-2 rounded-full bg-[#8db9b0] shadow-[0_0_12px_rgba(141,185,176,.48)]" aria-hidden="true" />
          </div>
          <p className="mt-1 truncate text-xs font-bold text-[#6f6a64]">
            {contextLabel || 'Tiny is listening in a gentle space.'}
          </p>
        </div>
        {recentCapsuleContext ? (
          <div className="hidden rounded-full border border-[#3c3228]/[0.08] bg-[#fbf8f3]/76 px-3 py-2 text-right shadow-[0_8px_20px_rgba(34,37,46,.06)] sm:block">
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#9b948c]">capsule</p>
            <p className="max-w-[150px] truncate text-xs font-black text-[#1f2430]">
              {recentCapsuleContext.emotionTag} / {recentCapsuleContext.locationName}
            </p>
          </div>
        ) : null}
      </div>
    </header>
  )
}
