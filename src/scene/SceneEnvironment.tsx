import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import { BackSide, Color, Fog, PMREMGenerator, ShaderMaterial } from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { SCENE_COLORS } from '../constants/sceneColors.constant'
import { sceneAnimatedState } from './sceneAnimatedState'

const SKY_RADIUS = 420
const FOG_NEAR = 48
const FOG_FAR = 165

const dayTop = new Color(SCENE_COLORS.skyDay.top)
const dayMiddle = new Color(SCENE_COLORS.skyDay.middle)
const dayHorizon = new Color(SCENE_COLORS.skyDay.horizon)
const nightTop = new Color(SCENE_COLORS.skyNight.top)
const nightMiddle = new Color(SCENE_COLORS.skyNight.middle)
const nightHorizon = new Color(SCENE_COLORS.skyNight.horizon)

/**
 * Gradient sky dome, distance fog in the horizon colour (so the ground melts into the sky),
 * and a neutral studio environment map for the soft reflections on glass, water and metal.
 */
export function SceneEnvironment() {
  const gl = useThree((state) => state.gl)
  const scene = useThree((state) => state.scene)

  const skyMaterial = useMemo(
    () =>
      new ShaderMaterial({
        side: BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
          topColor: { value: dayTop.clone() },
          middleColor: { value: dayMiddle.clone() },
          horizonColor: { value: dayHorizon.clone() },
        },
        vertexShader: /* glsl */ `
          varying vec3 vWorldPosition;
          void main() {
            vec4 worldPosition = modelMatrix * vec4(position, 1.0);
            vWorldPosition = worldPosition.xyz;
            gl_Position = projectionMatrix * viewMatrix * worldPosition;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 topColor;
          uniform vec3 middleColor;
          uniform vec3 horizonColor;
          varying vec3 vWorldPosition;
          void main() {
            float height = normalize(vWorldPosition).y;
            vec3 color = mix(horizonColor, middleColor, smoothstep(-0.02, 0.12, height));
            color = mix(color, topColor, smoothstep(0.12, 0.6, height));
            gl_FragColor = vec4(color, 1.0);
          }
        `,
      }),
    [],
  )

  useEffect(() => {
    const generator = new PMREMGenerator(gl)
    const environment = generator.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = environment
    scene.environmentIntensity = 0.3
    scene.fog = new Fog(SCENE_COLORS.skyDay.horizon, FOG_NEAR, FOG_FAR)
    return () => {
      scene.environment = null
      scene.fog = null
      environment.dispose()
      generator.dispose()
    }
  }, [gl, scene])

  useFrame(() => {
    const night = sceneAnimatedState.night
    skyMaterial.uniforms.topColor.value.copy(dayTop).lerp(nightTop, night)
    skyMaterial.uniforms.middleColor.value.copy(dayMiddle).lerp(nightMiddle, night)
    skyMaterial.uniforms.horizonColor.value.copy(dayHorizon).lerp(nightHorizon, night)
    if (scene.fog instanceof Fog) scene.fog.color.copy(skyMaterial.uniforms.horizonColor.value)
    scene.environmentIntensity = 0.3 - night * 0.2
  })

  return (
    <mesh material={skyMaterial} renderOrder={-1}>
      <sphereGeometry args={[SKY_RADIUS, 32, 16]} />
    </mesh>
  )
}
