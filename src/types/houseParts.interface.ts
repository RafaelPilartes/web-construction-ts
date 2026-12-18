import type { Object3D } from 'three'

/** Every named part the build timeline animates. Group parts animate their children one by one. */
export interface HouseParts {
  terrainMarks: Object3D
  foundation: Object3D
  slab: Object3D
  columnsGround: Object3D
  beamsGround: Object3D
  upperSlab: Object3D
  columnsUpper: Object3D
  beamsUpper: Object3D
  wallsGround: Object3D
  wallsUpper: Object3D
  windowsGround: Object3D
  windowsUpper: Object3D
  door: Object3D
  doorLeaf: Object3D
  garage: Object3D
  balcony: Object3D
  screen: Object3D
  roof: Object3D
  garageParapet: Object3D
  lawn: Object3D
  pool: Object3D
  garden: Object3D
  boundaryWall: Object3D
  gate: Object3D
  interiorsGround: Object3D
  interiorsUpper: Object3D
}
