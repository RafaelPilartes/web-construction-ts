/** Angola's 21 provinces (administrative division in force since 2025). */
export type ProvinceId =
  | 'bengo'
  | 'benguela'
  | 'bie'
  | 'cabinda'
  | 'cuando'
  | 'cubango'
  | 'cuanza-norte'
  | 'cuanza-sul'
  | 'cunene'
  | 'huambo'
  | 'huila'
  | 'icolo-e-bengo'
  | 'luanda'
  | 'lunda-norte'
  | 'lunda-sul'
  | 'malanje'
  | 'moxico'
  | 'moxico-leste'
  | 'namibe'
  | 'uige'
  | 'zaire'

export interface Province {
  id: ProvinceId
  name: string
  capital: string
  /** Capital city, in degrees. Used to place the dot on the illustrated map. */
  lon: number
  lat: number
}
