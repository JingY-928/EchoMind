type SocialAvatarProps = {
  avatar?: string
  name: string
  size?: 'sm' | 'md' | 'lg'
  tone?: 'me' | 'other' | 'mission'
}

const sizeClasses = {
  sm: 'h-9 w-9 text-xs',
  md: 'h-12 w-12 text-sm',
  lg: 'h-14 w-14 text-base',
}

const toneClasses = {
  me: 'bg-[linear-gradient(135deg,#f6c6a8_0%,#dcd3f0_100%)] text-[#322f35]',
  other: 'bg-[linear-gradient(135deg,#fbf8f3_0%,#e7dfd4_100%)] text-[#322f35]',
  mission: 'bg-[linear-gradient(135deg,#efe8df_0%,#dcd3f0_100%)] text-[#322f35]',
}

function looksLikeImageSource(value: string) {
  return /^(https?:\/\/|data:image\/|\/)/.test(value.trim())
}

function getInitial(name: string) {
  const cleanName = name.trim()
  if (!cleanName) return 'M'
  return cleanName.slice(0, 1).toUpperCase()
}

export function SocialAvatar({ avatar, name, size = 'md', tone = 'other' }: SocialAvatarProps) {
  const cleanAvatar = avatar?.trim()
  const showImage = cleanAvatar ? looksLikeImageSource(cleanAvatar) : false

  return (
    <span
      aria-label={`${name} avatar`}
      className={[
        'flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/80 font-black shadow-[0_10px_24px_rgba(34,37,46,.08)]',
        sizeClasses[size],
        toneClasses[tone],
      ].join(' ')}
    >
      {showImage ? (
        <img alt="" className="h-full w-full object-cover" src={cleanAvatar} />
      ) : (
        cleanAvatar?.slice(0, 1).toUpperCase() || getInitial(name)
      )}
    </span>
  )
}
