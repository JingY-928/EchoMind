import tinyArtistPainter from '../assets/tiny/skins/tiny_artist_painter.png'
import tinyAstronautSpace from '../assets/tiny/skins/tiny_astronaut_space.png'
import tinyAthleteBaseball from '../assets/tiny/skins/tiny_athlete_baseball.png'
import tinyBaseDefault from '../assets/tiny/skins/tiny_base_default.png'
import tinyBasketballPlayer from '../assets/tiny/skins/tiny_basketball_player.png'
import tinyCoffeeCasual from '../assets/tiny/skins/tiny_coffee_casual.png'
import tinyCulturalFanDance from '../assets/tiny/skins/tiny_cultural_fan_dance.png'
import tinyExplorerAdventure from '../assets/tiny/skins/tiny_explorer_adventure.png'
import tinyMusicianGuitar from '../assets/tiny/skins/tiny_musician_guitar.png'
import tinyScholarReader from '../assets/tiny/skins/tiny_scholar_reader.png'
import tinySkaterStreet from '../assets/tiny/skins/tiny_skater_street.png'
import tinyTravelerCamera from '../assets/tiny/skins/tiny_traveler_camera.png'
import tinyWizardMagic from '../assets/tiny/skins/tiny_wizard_magic.png'

export type TinySkinCategory =
  | 'sports'
  | 'lifestyle'
  | 'creative'
  | 'fantasy'
  | 'space'
  | 'culture'
  | 'adventure'
  | 'campus'

export type TinySkinRarity = 'common' | 'rare' | 'epic' | 'limited'

export type TinySkin = {
  id: string
  name: string
  description: string
  slogan: string
  image: string
  price: number
  category: TinySkinCategory
  rarity: TinySkinRarity
}

export const DEFAULT_TINY_SKIN_ID = 'tiny_base_default'
export const LEGACY_DEFAULT_TINY_SKIN_ID = 'tiny_explorer_adventure'

export const tinySkins: TinySkin[] = [
  {
    id: 'tiny_base_default',
    name: 'Tiny Base',
    description: 'Tiny’s first everyday look before unlocking more styles with Echo Points.',
    slogan: 'Start soft, grow slowly.',
    image: tinyBaseDefault,
    price: 0,
    category: 'campus',
    rarity: 'common',
  },
  {
    id: 'tiny_athlete_baseball',
    name: 'Baseball Rookie',
    description: 'A cheerful sporty Tiny who brings energy, teamwork, and motivation into everyday life.',
    slogan: 'Play with passion.',
    image: tinyAthleteBaseball,
    price: 120,
    category: 'sports',
    rarity: 'rare',
  },
  {
    id: 'tiny_skater_street',
    name: 'Street Skater',
    description: 'A free-spirited Tiny who explores life through movement, courage, and independence.',
    slogan: 'Ride your own path.',
    image: tinySkaterStreet,
    price: 120,
    category: 'lifestyle',
    rarity: 'rare',
  },
  {
    id: 'tiny_traveler_camera',
    name: 'Sunny Traveler',
    description: 'A warm Tiny who captures moments and turns daily life into meaningful memories.',
    slogan: 'Capture every moment.',
    image: tinyTravelerCamera,
    price: 110,
    category: 'lifestyle',
    rarity: 'common',
  },
  {
    id: 'tiny_artist_painter',
    name: 'Little Painter',
    description: 'A creative Tiny who expresses emotions through colors, imagination, and art.',
    slogan: 'Create what you feel.',
    image: tinyArtistPainter,
    price: 140,
    category: 'creative',
    rarity: 'rare',
  },
  {
    id: 'tiny_astronaut_space',
    name: 'Space Explorer',
    description: 'A dreamy Tiny who explores the unknown and embraces curiosity about the universe.',
    slogan: 'Beyond imagination.',
    image: tinyAstronautSpace,
    price: 180,
    category: 'space',
    rarity: 'epic',
  },
  {
    id: 'tiny_cultural_fan_dance',
    name: 'Cultural Dancer',
    description: 'A graceful Tiny inspired by traditional beauty and calm emotional expression.',
    slogan: 'Gentle but powerful.',
    image: tinyCulturalFanDance,
    price: 160,
    category: 'culture',
    rarity: 'epic',
  },
  {
    id: 'tiny_wizard_magic',
    name: 'Starlight Wizard',
    description: 'A magical Tiny who brings imagination, wonder, and hope into everyday moments.',
    slogan: 'Make your own magic.',
    image: tinyWizardMagic,
    price: 180,
    category: 'fantasy',
    rarity: 'epic',
  },
  {
    id: 'tiny_musician_guitar',
    name: 'Tiny Musician',
    description: 'A joyful Tiny who expresses emotions through music, rhythm, and creativity.',
    slogan: 'Let sound speak.',
    image: tinyMusicianGuitar,
    price: 140,
    category: 'creative',
    rarity: 'rare',
  },
  {
    id: 'tiny_basketball_player',
    name: 'Sunshine Player',
    description: 'An energetic Tiny who brings movement, positivity, and motivation.',
    slogan: 'Run fast, stay light.',
    image: tinyBasketballPlayer,
    price: 120,
    category: 'sports',
    rarity: 'rare',
  },
  {
    id: 'tiny_scholar_reader',
    name: 'Campus Scholar',
    description: 'A curious Tiny who loves learning, reflection, and quiet growth.',
    slogan: 'Stay curious.',
    image: tinyScholarReader,
    price: 100,
    category: 'campus',
    rarity: 'common',
  },
  {
    id: 'tiny_coffee_casual',
    name: 'Coffee Walker',
    description: 'A calm Tiny who enjoys slow life, warm moments, and peaceful daily rhythm.',
    slogan: 'Slow and warm.',
    image: tinyCoffeeCasual,
    price: 100,
    category: 'lifestyle',
    rarity: 'common',
  },
  {
    id: 'tiny_explorer_adventure',
    name: 'Little Adventurer',
    description: 'A brave Tiny who represents exploration, growth, and new beginnings.',
    slogan: 'Every step matters.',
    image: tinyExplorerAdventure,
    price: 120,
    category: 'adventure',
    rarity: 'common',
  },
]

export function getTinySkinById(skinId: string | null | undefined) {
  return tinySkins.find((skin) => skin.id === skinId) ?? tinySkins.find((skin) => skin.id === DEFAULT_TINY_SKIN_ID)!
}
