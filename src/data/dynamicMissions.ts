export type Mission = {
  id: string
  title: string
  description: string
  location: string
  participants: number
  capacity: number
  reward: number
  buildingId: string
  howToSteps?: string[]
  tinyTip?: string
}

export type BuildingMissions = Record<string, Mission[]>

export const buildingMissions: BuildingMissions = {
  'a-building': [
    {
      id: 'task-a-quiet-reset',
      title: 'Two-minute breathing reset',
      description: 'Pause by Building A and take two slow minutes to reset your pace.',
      location: 'Building A',
      participants: 0,
      capacity: 30,
      reward: 20,
      buildingId: 'a-building',
    },
    {
      id: 'task-a-soft-goal',
      title: 'One soft goal for tomorrow',
      description: 'Write one gentle, realistic thing that could make tomorrow feel lighter.',
      location: 'Building A',
      participants: 0,
      capacity: 36,
      reward: 15,
      buildingId: 'a-building',
    },
  ],
  'b-building': [
    {
      id: 'task-b-study-tip',
      title: 'Swap one tiny study tip',
      description: 'Leave a small study trick that might help another student through the day.',
      location: 'Building B',
      participants: 0,
      capacity: 45,
      reward: 16,
      buildingId: 'b-building',
    },
    {
      id: 'task-b-comfort-snack',
      title: 'Choose a comfort snack',
      description: 'Pick a small snack you would save for your next demanding day.',
      location: 'Building B',
      participants: 0,
      capacity: 40,
      reward: 12,
      buildingId: 'b-building',
    },
  ],
  'c-building': [
    {
      id: 'task-c-light-detail',
      title: 'Find the nicest light',
      description: 'Notice one patch of campus light that makes the moment feel softer.',
      location: 'Building C',
      participants: 0,
      capacity: 32,
      reward: 18,
      buildingId: 'c-building',
      howToSteps: [
        'Walk around Building C for 2 minutes.',
        'Notice one patch of light that feels soft.',
        'Record how it made the moment feel.',
      ],
      tinyTip: "You don't need to find the best light. Just notice one soft moment.",
    },
    {
      id: 'task-c-memory-share',
      title: 'One memory from this week',
      description: 'Leave a short memory worth keeping before the week moves on.',
      location: 'Building C',
      participants: 0,
      capacity: 40,
      reward: 22,
      buildingId: 'c-building',
    },
  ],
  'd-building': [
    {
      id: 'task-d-walk-route',
      title: 'Let the next corner decide',
      description: 'Take a short walk and let each corner gently choose your direction.',
      location: 'Building D',
      participants: 0,
      capacity: 28,
      reward: 24,
      buildingId: 'd-building',
    },
    {
      id: 'task-d-encouragement',
      title: 'One line for exam season',
      description: 'Write a small line of encouragement for someone carrying exam pressure.',
      location: 'Building D',
      participants: 0,
      capacity: 50,
      reward: 20,
      buildingId: 'd-building',
    },
  ],
  'e-building': [
    {
      id: 'task-e-window-pause',
      title: 'A window-side pause',
      description: 'Find a window near Building E and take one calm minute away from your tabs.',
      location: 'Building E',
      participants: 0,
      capacity: 30,
      reward: 14,
      buildingId: 'e-building',
    },
  ],
  'f-building': [
    {
      id: 'task-f-kind-check-in',
      title: 'A kind check-in',
      description: 'Write one small check-in you would send to a friend on a heavy day.',
      location: 'Building F',
      participants: 0,
      capacity: 35,
      reward: 16,
      buildingId: 'f-building',
    },
  ],
  'g-building': [
    {
      id: 'task-g-grounding-walk',
      title: 'Three grounding steps',
      description: 'Take three slower steps and notice one sound, one colour, and one texture.',
      location: 'Building G',
      participants: 0,
      capacity: 25,
      reward: 18,
      buildingId: 'g-building',
    },
  ],
  'h-building': [
    {
      id: 'task-h-quiet-corner',
      title: 'Name a quiet corner',
      description: 'Save a tiny campus corner where you could breathe between two busy things.',
      location: 'Building H',
      participants: 0,
      capacity: 40,
      reward: 15,
      buildingId: 'h-building',
    },
  ],
  'j-building': [
    {
      id: 'task-j-soft-reset',
      title: 'A soft reset plan',
      description: 'Choose one low-pressure way to begin again after a difficult moment.',
      location: 'Building J',
      participants: 0,
      capacity: 36,
      reward: 20,
      buildingId: 'j-building',
    },
  ],
}

export const featuredMission = buildingMissions['c-building'][0]
export const featuredMissionBuildingId = 'c-building'
