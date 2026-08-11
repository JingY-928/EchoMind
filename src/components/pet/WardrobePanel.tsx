import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { tinySkins, type TinySkin } from '../../data/tinySkins'
import {
  equipTinySkin,
  getEquippedTinySkin,
  getTinySkinStatus,
  redeemTinySkin,
  saveTinySkinState,
  type TinySkinState,
  type TinySkinStatus,
} from '../../lib/tinySkinStore'
import { syncJoinedTaskRewards } from '../../lib/taskRewardSync'

const statusLabels: Record<TinySkinStatus, string> = {
  locked: 'Locked',
  not_enough_points: 'Need points',
  redeemable: 'Redeem',
  owned: 'Owned',
  equipped: 'Equipped',
}

const rarityStyles: Record<TinySkin['rarity'], string> = {
  common: 'bg-[#f1eee7] text-[#706c66]',
  rare: 'bg-[#d9cfe8] text-[#22252e]',
  epic: 'bg-[#f28a5d]/20 text-[#22252e]',
  limited: 'bg-[#e8bc52]/78 text-[#22252e]',
}

type WardrobePanelProps = {
  showBackLink?: boolean
}

export function WardrobePanel({ showBackLink = true }: WardrobePanelProps) {
  const [searchParams] = useSearchParams()
  const [skinState, setSkinState] = useState<TinySkinState>(() => syncJoinedTaskRewards())
  const [selectedSkin, setSelectedSkin] = useState<TinySkin | null>(null)
  const equippedSkin = useMemo(() => getEquippedTinySkin(skinState), [skinState])

  useEffect(() => {
    const pointsParam = searchParams.get('points')
    if (!pointsParam) return

    const nextPoints = Number(pointsParam)
    if (!Number.isFinite(nextPoints) || nextPoints < 0) return

    setSkinState((state) => {
      const nextState = { ...state, echoPoints: Math.round(nextPoints) }
      saveTinySkinState(nextState)
      return nextState
    })
  }, [searchParams])

  function handleSkinAction(skin: TinySkin) {
    const status = getTinySkinStatus(skin, skinState)
    if (status === 'redeemable') {
      setSkinState((state) => redeemTinySkin(skin.id, state))
      return
    }
    if (status === 'owned') {
      setSkinState((state) => equipTinySkin(skin.id, state))
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-180px)] w-full max-w-[760px] flex-col gap-4">
      <TinyLooksHeader echoPoints={skinState.echoPoints} showBackLink={showBackLink} />
      <CurrentSkinPreview skin={equippedSkin} />
      <SkinGallery
        onOpenSkin={setSelectedSkin}
        onSkinAction={handleSkinAction}
        skinState={skinState}
      />
      {selectedSkin ? (
        <SkinDetailModal
          onClose={() => setSelectedSkin(null)}
          onSkinAction={handleSkinAction}
          skin={selectedSkin}
          status={getTinySkinStatus(selectedSkin, skinState)}
        />
      ) : null}
    </div>
  )
}

function TinyLooksHeader({ echoPoints, showBackLink }: { echoPoints: number; showBackLink: boolean }) {
  return (
    <header className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-[#706c66]">tiny skin gallery</p>
        <h1 className="brand-display mt-1 text-[42px] font-black leading-none text-[#22252e]">
          Tiny Looks
        </h1>
        <p className="mt-2 max-w-[280px] text-sm font-bold leading-6 text-[#706c66]">
          Collect Tiny&apos;s little styles and grow together
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2">
        <span className="rounded-full bg-[#e8bc52] px-4 py-2 text-xs font-black text-[#22252e] shadow-[0_10px_24px_rgba(34,37,46,.12)]">
          {echoPoints} Echo Points
        </span>
        {showBackLink ? (
          <Link className="soft-button min-h-10 px-4 text-xs" to="/pet">
            Back
          </Link>
        ) : null}
      </div>
    </header>
  )
}

function CurrentSkinPreview({ skin }: { skin: TinySkin }) {
  return (
    <section className="overflow-hidden rounded-[32px] bg-[#f5dfbd] p-4 shadow-[0_24px_70px_rgba(34,37,46,.12)]">
      <div className="grid gap-4 rounded-[28px] bg-[#fff7e8]/78 p-4 sm:grid-cols-[220px_1fr] sm:items-center">
        <div className="flex aspect-square items-center justify-center rounded-[26px] bg-[#fffaf1]/80 p-3">
          <img alt={skin.name} className="h-full w-full object-contain" draggable={false} src={skin.image} />
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#706c66]">current look</p>
          <h2 className="brand-display mt-2 text-[32px] font-black leading-tight text-[#22252e]">
            {skin.name}
          </h2>
          <p className="mt-2 text-base font-black text-[#f28a5d]">{skin.slogan}</p>
          <p className="mt-3 text-sm font-bold leading-6 text-[#706c66]">{skin.description}</p>
        </div>
      </div>
    </section>
  )
}

function SkinGallery({
  onOpenSkin,
  onSkinAction,
  skinState,
}: {
  onOpenSkin: (skin: TinySkin) => void
  onSkinAction: (skin: TinySkin) => void
  skinState: TinySkinState
}) {
  return (
    <section className="rounded-[32px] bg-[#fffaf1]/86 p-4 shadow-[0_18px_45px_rgba(34,37,46,.10)]">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#706c66]">skin gallery</p>
          <h2 className="brand-display mt-1 text-[30px] font-black leading-none text-[#22252e]">
            Choose one Tiny
          </h2>
        </div>
        <p className="text-xs font-bold leading-5 text-[#706c66]">One skin can be equipped at a time.</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
        {tinySkins.map((skin) => (
          <SkinCard
            key={skin.id}
            onOpenSkin={onOpenSkin}
            onSkinAction={onSkinAction}
            skin={skin}
            status={getTinySkinStatus(skin, skinState)}
          />
        ))}
      </div>
    </section>
  )
}

function SkinCard({
  onOpenSkin,
  onSkinAction,
  skin,
  status,
}: {
  onOpenSkin: (skin: TinySkin) => void
  onSkinAction: (skin: TinySkin) => void
  skin: TinySkin
  status: TinySkinStatus
}) {
  const isEquipped = status === 'equipped'
  const isActionDisabled = status === 'equipped' || status === 'not_enough_points' || status === 'locked'
  const actionLabel = status === 'redeemable' ? 'Redeem' : status === 'owned' ? 'Equip' : statusLabels[status]

  return (
    <article
      className={[
        'rounded-[24px] border p-3 shadow-[0_12px_28px_rgba(34,37,46,.08)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(34,37,46,.12)]',
        isEquipped ? 'border-[#f28a5d] bg-[#fff1dc]' : 'border-white/80 bg-[#fffaf1]',
      ].join(' ')}
    >
      <button
        className="block w-full text-left"
        onClick={() => onOpenSkin(skin)}
        type="button"
      >
        <div className="relative flex aspect-square items-center justify-center rounded-[20px] bg-[#f1eee7] p-2">
          <img alt={skin.name} className="h-full w-full object-contain" draggable={false} src={skin.image} />
          {isEquipped ? (
            <span className="absolute right-2 top-2 rounded-full bg-[#f28a5d] px-2 py-1 text-[10px] font-black text-[#fffaf1]">
              Equipped
            </span>
          ) : null}
        </div>
        <div className="mt-3 min-h-[106px]">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-black leading-5 text-[#22252e]">{skin.name}</h3>
            <span className={`rounded-full px-2 py-1 text-[10px] font-black uppercase ${rarityStyles[skin.rarity]}`}>
              {skin.rarity}
            </span>
          </div>
          <p className="mt-2 text-xs font-bold leading-5 text-[#706c66]">{skin.slogan}</p>
          <p className="mt-2 text-xs font-black text-[#22252e]">
            {status === 'not_enough_points' ? `Need ${skin.price} pts` : skin.price ? `${skin.price} pts` : 'Free'}
          </p>
        </div>
      </button>
      <button
        className={[
          'soft-button mt-3 min-h-10 w-full px-3 text-xs disabled:opacity-45',
          status === 'owned' ? 'bg-[#22252e] text-[#fffaf1]' : '',
          isEquipped ? 'bg-[#f28a5d] text-[#fffaf1]' : '',
        ].join(' ')}
        disabled={isActionDisabled}
        onClick={() => onSkinAction(skin)}
        type="button"
      >
        {actionLabel}
      </button>
    </article>
  )
}

function SkinDetailModal({
  onClose,
  onSkinAction,
  skin,
  status,
}: {
  onClose: () => void
  onSkinAction: (skin: TinySkin) => void
  skin: TinySkin
  status: TinySkinStatus
}) {
  const isActionDisabled = status === 'equipped' || status === 'not_enough_points' || status === 'locked'
  const actionLabel = status === 'redeemable' ? 'Redeem' : status === 'owned' ? 'Equip' : statusLabels[status]

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#22252e]/36 p-3 backdrop-blur-sm sm:items-center">
      <section
        aria-modal="true"
        aria-label={`${skin.name} details`}
        className="w-full max-w-[430px] rounded-[32px] bg-[#fffaf1] p-4 shadow-[0_28px_80px_rgba(34,37,46,.28)]"
        role="dialog"
      >
        <div className="flex items-center justify-between gap-3">
          <span className={`rounded-full px-3 py-1 text-xs font-black uppercase ${rarityStyles[skin.rarity]}`}>
            {skin.rarity}
          </span>
          <button className="soft-button min-h-10 px-4 text-xs" onClick={onClose} type="button">
            Close
          </button>
        </div>
        <div className="mt-4 flex aspect-square items-center justify-center rounded-[28px] bg-[#f1eee7] p-4">
          <img alt={skin.name} className="h-full w-full object-contain" draggable={false} src={skin.image} />
        </div>
        <h2 className="brand-display mt-4 text-[34px] font-black leading-none text-[#22252e]">{skin.name}</h2>
        <p className="mt-2 text-base font-black text-[#f28a5d]">{skin.slogan}</p>
        <p className="mt-3 text-sm font-bold leading-6 text-[#706c66]">{skin.description}</p>
        <button
          className="soft-button mt-5 min-h-12 w-full bg-[#22252e] text-sm text-[#fffaf1] disabled:opacity-45"
          disabled={isActionDisabled}
          onClick={() => onSkinAction(skin)}
          type="button"
        >
          {actionLabel}
        </button>
      </section>
    </div>
  )
}
