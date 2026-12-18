import { useCallback, useState } from 'react'
import { COARSE_POINTER_QUERY } from '../constants/mediaQueries.constant'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { zoomBy } from '../hooks/useOrbitControls'
import { resetShowcaseView, showcaseStore } from '../services/showcaseStore'
import type { FacadeFinish } from '../types/facadeFinish.type'

/** Options of "A tua casa". React state drives the controls; the shared store drives the scene. */
export const useShowcaseViewModel = () => {
  const [facade, setFacadeState] = useState<FacadeFinish>(showcaseStore.facade)
  const [night, setNightState] = useState(showcaseStore.night === 1)
  const [exploded, setExplodedState] = useState(showcaseStore.exploded === 1)
  const touch = useMediaQuery(COARSE_POINTER_QUERY)

  const setFacade = useCallback((value: FacadeFinish) => {
    showcaseStore.facade = value
    setFacadeState(value)
  }, [])

  const setNight = useCallback((value: boolean) => {
    showcaseStore.night = value ? 1 : 0
    setNightState(value)
  }, [])

  const setExploded = useCallback((value: boolean) => {
    showcaseStore.exploded = value ? 1 : 0
    setExplodedState(value)
  }, [])

  return {
    facade,
    night,
    exploded,
    touch,
    setFacade,
    setNight,
    setExploded,
    zoomIn: () => zoomBy(1),
    zoomOut: () => zoomBy(-1),
    resetView: resetShowcaseView,
  }
}
