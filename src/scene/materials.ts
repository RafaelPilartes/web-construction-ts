import { DoubleSide, MeshStandardMaterial } from 'three'
import { SCENE_COLORS } from '../constants/sceneColors.constant'

const matte = (color: string, roughness = 0.88) => new MeshStandardMaterial({ color, roughness, metalness: 0 })

/** Shared materials: one instance each, reused by every part of the model. */
export const MATERIALS = {
  baseTop: matte(SCENE_COLORS.baseTop, 0.95),
  baseSide: matte(SCENE_COLORS.baseSide, 0.95),
  chalk: matte(SCENE_COLORS.chalk, 1),
  stake: matte(SCENE_COLORS.stake),
  stakeHead: matte(SCENE_COLORS.stakeHead),
  string: matte(SCENE_COLORS.string, 0.7),
  foundation: matte(SCENE_COLORS.foundation),
  slab: matte(SCENE_COLORS.slab),
  structure: matte(SCENE_COLORS.structure),
  wall: matte(SCENE_COLORS.wall, 0.92),
  roof: matte(SCENE_COLORS.roof, 0.8),
  roofUnderside: new MeshStandardMaterial({ color: SCENE_COLORS.wallInterior, roughness: 0.95, side: DoubleSide }),
  roofRidge: matte(SCENE_COLORS.roofRidge, 0.8),
  frame: matte(SCENE_COLORS.frame, 0.6),
  glass: new MeshStandardMaterial({
    color: SCENE_COLORS.glass,
    roughness: 0.08,
    metalness: 0.1,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
  }),
  door: matte(SCENE_COLORS.door, 0.7),
  floor: matte(SCENE_COLORS.floor, 0.8),
  rug: matte(SCENE_COLORS.rug, 1),
  sofa: matte(SCENE_COLORS.sofa, 0.95),
  cushion: matte(SCENE_COLORS.cushion, 0.95),
  wood: matte(SCENE_COLORS.wood, 0.7),
  woodDark: matte(SCENE_COLORS.woodDark, 0.7),
  lampShade: new MeshStandardMaterial({
    color: SCENE_COLORS.lampShade,
    emissive: SCENE_COLORS.lampLight,
    emissiveIntensity: 0.9,
    roughness: 0.9,
  }),
  shelf: matte(SCENE_COLORS.shelf),
  books: SCENE_COLORS.book.map((color) => matte(color, 0.85)),
  foliage: matte(SCENE_COLORS.foliage, 0.95),
  foliageDark: matte(SCENE_COLORS.foliageDark, 0.95),
  trunk: matte(SCENE_COLORS.trunk),
  path: matte(SCENE_COLORS.path, 0.95),
} as const
