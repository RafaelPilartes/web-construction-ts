import { createContext, useContext } from 'react'
import type { DeviceTier } from '../types/deviceTier.type'

export const SceneQualityContext = createContext<DeviceTier>('high')

export const useSceneQuality = (): DeviceTier => useContext(SceneQualityContext)
