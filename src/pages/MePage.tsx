import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CapsuleDetailModal } from '../components/CapsuleDetailModal'
import { CapsuleItem } from '../components/CapsuleItem'
import { PageCard } from '../components/PageCard'
import { ToyPet } from '../components/ToyPet'
import { getCurrentUser, logout } from '../lib/auth'
import { listCapsules, type SavedCapsule } from '../lib/capsulesApi'

export function MePage() {
  const user = getCurrentUser()
  const [savedCapsules, setSavedCapsules] = useState<SavedCapsule[]>([])
  const [selectedCapsule, setSelectedCapsule] = useState<SavedCapsule | null>(null)
  const latestCapsule = savedCapsules[0]

  useEffect(() => {
    listCapsules()
      .then(setSavedCapsules)
      .catch(() => setSavedCapsules([]))
  }, [])

  return (
    <div className="space-y-5">
      <PageCard className="bg-[#e8bc52]/72">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#22252e]/60">
              my collection
            </p>
            <h2 className="brand-display mt-2 text-5xl font-black leading-none text-[#22252e]">
              {user ? `@${user.username}` : 'Guest shelf'}
            </h2>
            <p className="mt-3 text-sm font-bold text-[#22252e]/66">
              {user ? 'Your mood capsules are saved.' : 'Log in to save mood capsules for real.'}
            </p>
          </div>
          <ToyPet size="sm" mood="curious" />
        </div>
        <div className="mt-5 flex gap-3">
          {user ? (
            <button className="soft-button px-5" onClick={logout} type="button">
              Log out
            </button>
          ) : (
            <>
              <Link className="soft-button px-5" to="/login">
                Log in
              </Link>
              <Link className="soft-button bg-[#f28a5d] px-5" to="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </PageCard>

      {latestCapsule ? (
        <PageCard className="bg-[#d9cfe8]/78">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#22252e]/60">
            latest mood snapshot
          </p>
          <div className="mt-3 flex items-start justify-between gap-4">
            <div>
              <h3 className="brand-display text-4xl font-black leading-none text-[#22252e]">
                {latestCapsule.emotion}
              </h3>
              <p className="mt-2 text-sm font-black text-[#706c66]">{latestCapsule.locationName}</p>
            </div>
            <button
              className="rounded-full bg-[#fffaf1] px-4 py-2 text-xs font-black text-[#22252e] shadow-sm"
              onClick={() => setSelectedCapsule(latestCapsule)}
              type="button"
            >
              Open
            </button>
          </div>
          <p className="mt-4 text-sm font-semibold leading-6 text-[#3f4249]">
            {latestCapsule.note}
          </p>
        </PageCard>
      ) : null}

      <div className="space-y-3">
        {savedCapsules.length === 0 ? (
          <PageCard className="bg-[#fffaf1]/82">
            <h3 className="brand-display text-3xl font-black text-[#22252e]">Your shelf is empty.</h3>
            <p className="mt-3 text-sm font-semibold leading-6 text-[#706c66]">
              Create a capsule from Record, choose a mood, and pin it to the map.
            </p>
          </PageCard>
        ) : null}

        {savedCapsules.map((capsule) => (
          <CapsuleItem capsule={capsule} key={capsule.id} onClick={setSelectedCapsule} />
        ))}
      </div>

      <CapsuleDetailModal capsule={selectedCapsule} onClose={() => setSelectedCapsule(null)} />
    </div>
  )
}
