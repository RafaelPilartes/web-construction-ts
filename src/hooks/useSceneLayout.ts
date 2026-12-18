import { MOBILE_LAYOUT_QUERY } from '../constants/mediaQueries.constant'
import type { SceneLayout } from '../types/sceneLayout.type'
import { useMediaQuery } from './useMediaQuery'

export const useSceneLayout = (): SceneLayout => (useMediaQuery(MOBILE_LAYOUT_QUERY) ? 'mobile' : 'desktop')
