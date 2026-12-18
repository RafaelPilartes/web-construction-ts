let cachedSupport: boolean | null = null

export const isWebGLAvailable = (): boolean => {
  if (cachedSupport !== null) return cachedSupport
  try {
    const canvas = document.createElement('canvas')
    cachedSupport = Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    cachedSupport = false
  }
  return cachedSupport
}
