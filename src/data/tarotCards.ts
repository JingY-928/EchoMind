export interface TarotCard {
  name: string
  title: string
  image: string
  shortDescription: string
  keywords: string[]
  interpretation: string
  meaning: string
  guidance: string
}

type TarotCardSeed = Omit<TarotCard, 'meaning' | 'guidance'>

const tarotImage = (name: string) => `/images/${name}.png`

function createDefaultGuidance(card: TarotCardSeed) {
  return `Let ${card.title} help you notice ${card.keywords[0] ?? 'one small truth'} with a little more patience today.`
}

const tarotCardSeeds: TarotCardSeed[] = [
  {
    name: 'THE_LOVERS',
    title: 'The Lovers',
    image: tarotImage('THE_LOVERS'),
    shortDescription:
      'Two Tiny characters stand hand in hand in a blooming garden, watched over by a gentle winged figure above, with flowers and a glowing sun surrounding them.',
    keywords: ['love', 'partnership', 'harmony', 'choices'],
    interpretation: 'Represents love, meaningful relationships, and important choices.',
  },
  {
    name: 'THE_MAGICIAN',
    title: 'The Magician',
    image: tarotImage('THE_MAGICIAN'),
    shortDescription:
      'Tiny stands behind a wooden table holding a glowing wand, with symbolic items like a cup, sword, pentacle, and wand laid before them in a lush floral setting.',
    keywords: ['manifestation', 'skill', 'power', 'action'],
    interpretation: "Represents taking action, using one's skills, and manifesting intentions.",
  },
  {
    name: 'THE_MOON',
    title: 'The Moon',
    image: tarotImage('THE_MOON'),
    shortDescription:
      'Tiny sits beneath a large glowing moon between two towers, accompanied by a wolf, a dog, and a crab in the water, while holding a softly lit lantern.',
    keywords: ['intuition', 'illusion', 'mystery', 'dreams'],
    interpretation: 'Represents intuition, hidden truths, and navigating uncertainty or illusion.',
  },
  {
    name: 'THE_SAGE',
    title: 'The Sage',
    image: tarotImage('THE_SAGE'),
    shortDescription:
      'Tiny, dressed in a scholarly robe and cap, writes in an open book at a desk surrounded by scrolls, crystals, books, and a crystal ball beneath a starry arch.',
    keywords: ['wisdom', 'learning', 'guidance', 'reflection'],
    interpretation: 'Represents wisdom, knowledge, and thoughtful guidance.',
  },
  {
    name: 'THE_STAR',
    title: 'The Star',
    image: tarotImage('THE_STAR'),
    shortDescription:
      'Tiny pours water from two golden jugs into a gentle stream under a brilliant starry sky, surrounded by flowers and a peaceful natural landscape.',
    keywords: ['hope', 'inspiration', 'renewal', 'serenity'],
    interpretation: 'Represents hope, inspiration, and spiritual renewal.',
  },
  {
    name: 'THE_HIGH_PRIESTESS',
    title: 'The High Priestess',
    image: tarotImage('THE_HIGH_PRIESTESS'),
    shortDescription:
      'Tiny sits calmly between two decorated pillars, holding a moon-marked scroll and wearing a crescent headdress, with pomegranates and soft incense completing the sacred scene.',
    keywords: ['intuition', 'mystery', 'inner wisdom', 'secrets'],
    interpretation: 'Represents intuition, inner knowledge, and spiritual insight.',
  },
  {
    name: 'THE_JOURNEY',
    title: 'The Journey',
    image: tarotImage('THE_JOURNEY'),
    shortDescription:
      'Tiny walks along a winding path holding a lantern and map, with signposts pointing toward adventure, discovery, and wonder in a bright fantasy landscape.',
    keywords: ['adventure', 'growth', 'exploration', 'path'],
    interpretation: "Represents personal growth, adventure, and life's journey.",
  },
  {
    name: 'THE_JOY',
    title: 'The Joy',
    image: tarotImage('THE_JOY'),
    shortDescription:
      'Tiny raises a golden cup in celebration amid cakes, fruit, flowers, and colorful ribbons, beneath a smiling sun in a cheerful festive garden.',
    keywords: ['celebration', 'happiness', 'gratitude', 'success'],
    interpretation: 'Represents happiness, celebration, and joyful moments.',
  },
  {
    name: 'THE_HARMONY',
    title: 'The Harmony',
    image: tarotImage('THE_HARMONY'),
    shortDescription:
      'Tiny sits on a stone pedestal in a blooming garden, holding a golden harp beneath two doves and a radiant sun.',
    keywords: ['peace', 'balance', 'beauty', 'joy'],
    interpretation: 'Represents emotional balance, inner peace, and harmonious relationships.',
  },
  {
    name: 'THE_HANGED_MAN',
    title: 'The Hanged Man',
    image: tarotImage('THE_HANGED_MAN'),
    shortDescription:
      'Tiny hangs upside down from a flowering tree branch above a calm river valley, glowing softly with a halo-like light.',
    keywords: ['sacrifice', 'perspective', 'pause', 'reflection'],
    interpretation: 'Suggests taking a step back, reassessing situations, and seeing things from a new angle.',
  },
  {
    name: 'THE_HERMIT',
    title: 'The Hermit',
    image: tarotImage('THE_HERMIT'),
    shortDescription:
      'Tiny stands alone on a rocky cliff in a hooded robe, holding a glowing lantern under a starry sky.',
    keywords: ['solitude', 'guidance', 'introspection', 'wisdom'],
    interpretation: 'Symbolizes seeking inner wisdom, self-reflection, and guidance through solitude.',
  },
  {
    name: 'THE_HIEROPHANT',
    title: 'The Hierophant',
    image: tarotImage('THE_HIEROPHANT'),
    shortDescription:
      'Tiny appears as a serene spiritual guide seated on a throne, wearing ceremonial robes and holding a golden staff.',
    keywords: ['tradition', 'teaching', 'ritual', 'spirituality'],
    interpretation: 'Represents learning, adherence to tradition, and moral guidance.',
  },
  {
    name: 'DEATH',
    title: 'Death',
    image: tarotImage('DEATH'),
    shortDescription:
      'Tiny stands calmly in a transformed landscape, holding a white lily as withered flowers lie on one side and new growth appears on the other.',
    keywords: ['transformation', 'endings', 'renewal', 'change'],
    interpretation: 'Indicates the end of a cycle, letting go, and welcoming transformation or rebirth.',
  },
  {
    name: 'JUDGEMENT',
    title: 'Judgement',
    image: tarotImage('JUDGEMENT'),
    shortDescription:
      'An angelic Tiny blows a golden trumpet above three joyful figures rising below in a radiant garden.',
    keywords: ['awakening', 'renewal', 'decision', 'clarity'],
    interpretation:
      'Represents awakening, evaluating past actions, and receiving clarity or a call to higher purpose.',
  },
  {
    name: 'JUSTICE',
    title: 'Justice',
    image: tarotImage('JUSTICE'),
    shortDescription:
      'Tiny stands on a pedestal in white robes, holding a sword in one hand and balanced scales in the other beneath a soft glowing sun.',
    keywords: ['fairness', 'truth', 'balance', 'law'],
    interpretation: 'Symbolizes fairness, accountability, and making decisions based on truth.',
  },
  {
    name: 'STRENGTH',
    title: 'Strength',
    image: tarotImage('STRENGTH'),
    shortDescription:
      'Tiny gently embraces a calm lion in a flower-filled meadow, beneath an infinity symbol and warm sunlight.',
    keywords: ['courage', 'compassion', 'patience', 'inner power'],
    interpretation: 'Represents courage, gentle strength, and mastering emotions with compassion.',
  },
  {
    name: 'TEMPERANCE',
    title: 'Temperance',
    image: tarotImage('TEMPERANCE'),
    shortDescription:
      'Tiny appears as a winged angel standing in a stream, pouring water between two golden cups under a luminous sky.',
    keywords: ['balance', 'moderation', 'harmony', 'healing'],
    interpretation: 'Indicates moderation, harmony, and the blending of opposites for balance.',
  },
  {
    name: 'THE_BLOOM',
    title: 'The Bloom',
    image: tarotImage('THE_BLOOM'),
    shortDescription:
      'Tiny sits in a lush flowering garden, watering the blossoms with a golden watering can under a glowing sun.',
    keywords: ['growth', 'creativity', 'nurturing', 'flourishing'],
    interpretation: 'Represents creativity, personal growth, and the nurturing of talents or projects.',
  },
  {
    name: 'THE_CHARIOT',
    title: 'The Chariot',
    image: tarotImage('THE_CHARIOT'),
    shortDescription:
      'Tiny rides in an ornate golden chariot beneath a starry canopy, led by two sphinx-like animals in black and white.',
    keywords: ['determination', 'control', 'victory', 'drive'],
    interpretation: 'Symbolizes determination, focused action, and achieving goals through willpower.',
  },
  {
    name: 'THE_DREAMER',
    title: 'The Dreamer',
    image: tarotImage('THE_DREAMER'),
    shortDescription:
      'Tiny rests dreamily on a pedestal beneath a moonlit sky, holding a wand while surrounded by books and a crystal ball.',
    keywords: ['intuition', 'imagination', 'vision', 'reflection'],
    interpretation: 'Represents dreams, creative vision, and following intuition for guidance.',
  },
  {
    name: 'THE_EMPEROR',
    title: 'The Emperor',
    image: tarotImage('THE_EMPEROR'),
    shortDescription:
      'Tiny sits on a grand throne wearing a crown and royal robes, holding a scepter and orb with mountains behind.',
    keywords: ['authority', 'structure', 'stability', 'leadership'],
    interpretation: 'Symbolizes authority, stability, and strong leadership or discipline.',
  },
  {
    name: 'THE_EMPRESS',
    title: 'The Empress',
    image: tarotImage('THE_EMPRESS'),
    shortDescription:
      'Tiny sits gracefully in a blooming field on a cushioned throne, crowned and holding a Venus staff.',
    keywords: ['abundance', 'nurturing', 'fertility', 'beauty'],
    interpretation: 'Represents abundance, creativity, and nurturing energy.',
  },
  {
    name: 'THE_FOOL',
    title: 'The Fool',
    image: tarotImage('THE_FOOL'),
    shortDescription:
      'Tiny steps joyfully near the edge of a cliff with a small bundle over the shoulder, accompanied by a cheerful little dog.',
    keywords: ['new beginnings', 'innocence', 'adventure', 'optimism'],
    interpretation: 'Indicates a fresh start, taking a leap of faith, and embracing new opportunities.',
  },
  {
    name: 'THE_GUARDIAN',
    title: 'The Guardian',
    image: tarotImage('THE_GUARDIAN'),
    shortDescription:
      'Tiny stands on a pedestal before a castle, holding a shining sword and star-marked shield between ceremonial banners.',
    keywords: ['protection', 'courage', 'defense', 'steadfastness'],
    interpretation: 'Represents vigilance, protection, and courageous defense of what is important.',
  },
]

export const tarotCards: TarotCard[] = tarotCardSeeds.map((card) => ({
  ...card,
  meaning: card.interpretation,
  guidance: createDefaultGuidance(card),
}))
