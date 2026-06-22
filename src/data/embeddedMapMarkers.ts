export type Marker = {
  id: string
  buildingId: string
  x: number
  y: number
}

/**
 * Hit areas aligned to the purple pins already embedded in campus-map.png.
 * These coordinates never render a new marker; they only make the existing
 * image markers interactive.
 */
export const embeddedMapMarkers: Marker[] = [
  { id: 'A', buildingId: 'a-building', x: 0.672, y: 0.685 },
  { id: 'B', buildingId: 'b-building', x: 0.756, y: 0.562 },
  { id: 'C', buildingId: 'c-building', x: 0.73, y: 0.357 },
  { id: 'D', buildingId: 'd-building', x: 0.553, y: 0.296 },
  { id: 'E', buildingId: 'e-building', x: 0.424, y: 0.363 },
  { id: 'F', buildingId: 'f-building', x: 0.392, y: 0.627 },
  { id: 'G', buildingId: 'g-building', x: 0.433, y: 0.728 },
  { id: 'H', buildingId: 'h-building', x: 0.588, y: 0.443 },
  { id: 'J', buildingId: 'j-building', x: 0.494, y: 0.592 },
]
