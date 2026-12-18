import type { Group, Light, Object3D } from 'three'

export interface HouseParts {
  terrainMarks: Object3D
  foundation: Object3D
  slab: Object3D
  columns: Object3D
  beams: Object3D
  walls: Object3D
  windows: Object3D
  door: Object3D
  doorLeaf: Group
  roof: Object3D
  livingRoom: Object3D
  interiorLights: Light[]
}
