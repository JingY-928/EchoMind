import { TinyAvatar } from './TinyAvatar'

type ToyPetProps = {
  size?: 'sm' | 'md' | 'lg'
  mood?: 'soft' | 'curious' | 'sleepy'
}
/** @deprecated Use TinyAvatar in new components. Kept for existing page layouts. */
export function ToyPet({ size = 'md' }: ToyPetProps) {
  return <TinyAvatar className="floaty" size={size} />
}
