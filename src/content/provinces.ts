import type { Province } from '../types/content/province.type'

/** Real geography (not demo): province names, capitals and their approximate position. */
export const PROVINCES: Province[] = [
  { id: 'bengo', name: 'Bengo', capital: 'Caxito', lon: 13.66, lat: -8.58 },
  { id: 'benguela', name: 'Benguela', capital: 'Benguela', lon: 13.4, lat: -12.58 },
  { id: 'bie', name: 'Bié', capital: 'Cuíto', lon: 16.93, lat: -12.38 },
  { id: 'cabinda', name: 'Cabinda', capital: 'Cabinda', lon: 12.19, lat: -5.55 },
  { id: 'cuando', name: 'Cuando', capital: 'Mavinga', lon: 20.36, lat: -15.79 },
  { id: 'cubango', name: 'Cubango', capital: 'Menongue', lon: 17.69, lat: -14.66 },
  { id: 'cuanza-norte', name: 'Cuanza Norte', capital: "N'dalatando", lon: 14.91, lat: -9.3 },
  { id: 'cuanza-sul', name: 'Cuanza Sul', capital: 'Sumbe', lon: 13.84, lat: -11.21 },
  { id: 'cunene', name: 'Cunene', capital: 'Ondjiva', lon: 15.73, lat: -17.07 },
  { id: 'huambo', name: 'Huambo', capital: 'Huambo', lon: 15.74, lat: -12.78 },
  { id: 'huila', name: 'Huíla', capital: 'Lubango', lon: 13.49, lat: -14.92 },
  { id: 'icolo-e-bengo', name: 'Icolo e Bengo', capital: 'Catete', lon: 13.71, lat: -9.1 },
  { id: 'luanda', name: 'Luanda', capital: 'Luanda', lon: 13.23, lat: -8.84 },
  { id: 'lunda-norte', name: 'Lunda Norte', capital: 'Dundo', lon: 20.83, lat: -7.38 },
  { id: 'lunda-sul', name: 'Lunda Sul', capital: 'Saurimo', lon: 20.39, lat: -9.66 },
  { id: 'malanje', name: 'Malanje', capital: 'Malanje', lon: 16.34, lat: -9.54 },
  { id: 'moxico', name: 'Moxico', capital: 'Luena', lon: 19.92, lat: -11.78 },
  { id: 'moxico-leste', name: 'Moxico Leste', capital: 'Cazombo', lon: 22.9, lat: -11.88 },
  { id: 'namibe', name: 'Namibe', capital: 'Moçâmedes', lon: 12.15, lat: -15.2 },
  { id: 'uige', name: 'Uíge', capital: 'Uíge', lon: 15.06, lat: -7.61 },
  { id: 'zaire', name: 'Zaire', capital: "M'banza Kongo", lon: 14.24, lat: -6.27 },
]

export const provinceById = (id: string): Province | undefined => PROVINCES.find((province) => province.id === id)
