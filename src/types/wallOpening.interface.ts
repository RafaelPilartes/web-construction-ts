export interface WallOpening {
  /** Distance from the wall start to the opening centre, in metres. */
  offset: number
  width: number
  bottom: number
  top: number
  kind: 'window' | 'door' | 'passage' | 'garage'
}
