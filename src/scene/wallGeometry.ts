import type { WallOpening } from '../types/wallOpening.interface'
import type { WallSegment } from '../types/wallSegment.interface'

/**
 * Splits a straight wall into solid boxes around its openings:
 * full-height piers between openings, plus a sill piece below and a lintel piece above each opening.
 */
export const buildWallSegments = (length: number, height: number, openings: WallOpening[]): WallSegment[] => {
  const segments: WallSegment[] = []
  const sorted = [...openings].sort((first, second) => first.offset - second.offset)
  let cursor = 0

  for (const opening of sorted) {
    const openingStart = opening.offset - opening.width / 2
    const openingEnd = opening.offset + opening.width / 2
    if (openingStart > cursor) {
      segments.push({ along: (cursor + openingStart) / 2, length: openingStart - cursor, bottom: 0, height })
    }
    if (opening.bottom > 0) {
      segments.push({ along: opening.offset, length: opening.width, bottom: 0, height: opening.bottom })
    }
    if (opening.top < height) {
      segments.push({ along: opening.offset, length: opening.width, bottom: opening.top, height: height - opening.top })
    }
    cursor = openingEnd
  }

  if (cursor < length) {
    segments.push({ along: (cursor + length) / 2, length: length - cursor, bottom: 0, height })
  }
  return segments
}

export const wallLength = (start: [number, number], end: [number, number]): number =>
  Math.hypot(end[0] - start[0], end[1] - start[1])

/** Rotation about Y that points the local +x axis from start to end. */
export const wallRotationY = (start: [number, number], end: [number, number]): number =>
  -Math.atan2(end[1] - start[1], end[0] - start[0])
