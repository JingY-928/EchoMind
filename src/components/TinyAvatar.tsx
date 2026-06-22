import { useTinySkin } from '../hooks/useTinySkin'

type TinyAvatarProps = {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  imageClassName?: string
}

const sizes = {
  xs: 'h-16 w-16',
  sm: 'h-28 w-28',
  md: 'h-40 w-40',
  lg: 'h-56 w-56',
  xl: 'h-72 w-72',
}

export function TinyAvatar({ size = 'md', className = '', imageClassName = '' }: TinyAvatarProps) {
  const { equippedSkin } = useTinySkin()

  return (
    <div
      aria-label={`${equippedSkin.name}, the EchoMind companion character`}
      className={`relative flex items-center justify-center ${sizes[size]} ${className}`}
      data-tiny-appearance={equippedSkin.id}
    >
      <img
        alt={equippedSkin.name}
        className={`h-full w-full object-contain drop-shadow-[0_16px_24px_rgba(34,37,46,.14)] ${imageClassName}`}
        draggable={false}
        src={equippedSkin.image}
      />
    </div>
  )
}
