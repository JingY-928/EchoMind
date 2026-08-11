import { Link } from 'react-router-dom'
import { getTemplate } from '../../lib/appData'
import type { SavedCapsule } from '../../lib/capsulesApi'
import type { JournalWeeklyData } from '../../lib/journalData'

const entryDateFormatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

function getSnippet(note: string) {
  if (!note.trim()) return 'A quiet feeling was placed here.'
  return note.length > 118 ? `${note.slice(0, 118).trim()}...` : note
}

function CapsuleMemoryCard({ capsule }: { capsule: SavedCapsule }) {
  const template = getTemplate(capsule.emotion)
  const isVoice = capsule.audioDurationSeconds > 0

  return (
    <article className="rounded-[24px] bg-[#fffaf3]/88 p-4 shadow-[0_10px_24px_rgba(34,37,46,.06)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#8b8780]">
            {entryDateFormatter.format(new Date(capsule.createdAt))}
          </p>
          <h3 className="mt-1 text-base font-black leading-6 text-[#22252e]">{capsule.cardTitle || template.title}</h3>
        </div>
        <span
          className="shrink-0 rounded-full px-3 py-1.5 text-xs font-black text-[#22252e]"
          style={{ background: template.accent }}
        >
          {capsule.emotion}
        </span>
      </div>

      <p className="mt-3 border-l-2 border-[#22252e]/10 pl-3 text-sm font-semibold leading-6 text-[#3f4249]">
        {getSnippet(capsule.note)}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-[#f1eee7] px-3 py-1 text-[11px] font-black text-[#706c66]">
          {capsule.locationName || 'Somewhere on campus'}
        </span>
        <span className="rounded-full bg-[#f1eee7] px-3 py-1 text-[11px] font-black text-[#706c66]">
          {isVoice ? `Voice capsule ${capsule.audioDurationSeconds}s` : 'Text capsule'}
        </span>
        <span className="rounded-full bg-[#f1eee7] px-3 py-1 text-[11px] font-black text-[#706c66]">
          {capsule.isPublic ? 'Public memory' : 'Private memory'}
        </span>
      </div>
    </article>
  )
}

export function CapsuleMemoryList({ journal }: { journal: JournalWeeklyData }) {
  return (
    <section className="rounded-[28px] bg-[#f7efe2]/78 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#8b8780]">capsule memories</p>
          <h2 className="brand-display mt-1 text-[30px] font-black leading-tight text-[#22252e]">
            Small moments you kept
          </h2>
        </div>
        <span className="rounded-full bg-[#fffaf3] px-3 py-1.5 text-xs font-black text-[#706c66]">
          {journal.textCapsuleCount} text / {journal.voiceCapsuleCount} voice
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {journal.capsuleMemories.length ? (
          journal.capsuleMemories.map((capsule) => <CapsuleMemoryCard capsule={capsule} key={capsule.id} />)
        ) : (
          <div className="rounded-[24px] bg-[#fffaf3]/88 p-4">
            <p className="text-sm font-bold leading-6 text-[#706c66]">
              Your journal is quiet for now. One small feeling is enough to begin.
            </p>
            <Link className="soft-button mt-4 inline-flex bg-[#f28a5d] px-5 text-sm" to="/record">
              Record one feeling
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
