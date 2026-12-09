'use client'

import { useEffect, useRef } from 'react'

import styles from './IconAspiralAnimated.module.css'

type GeoPoint = readonly [longitude: number, latitude: number]

const landmasses: readonly (readonly GeoPoint[])[] = [
  [
    [-168, 68],
    [-150, 72],
    [-130, 68],
    [-125, 55],
    [-118, 49],
    [-124, 40],
    [-116, 32],
    [-105, 23],
    [-97, 16],
    [-82, 9],
    [-78, 25],
    [-80, 35],
    [-66, 45],
    [-60, 53],
    [-80, 58],
    [-95, 70],
    [-125, 73],
  ],
  [
    [-52, 60],
    [-42, 60],
    [-22, 72],
    [-32, 83],
    [-50, 82],
    [-64, 72],
  ],
  [
    [-81, 12],
    [-70, 10],
    [-52, -3],
    [-38, -15],
    [-50, -30],
    [-60, -53],
    [-72, -55],
    [-78, -35],
    [-81, -5],
  ],
  [
    [-11, 35],
    [-10, 55],
    [0, 60],
    [10, 70],
    [25, 68],
    [35, 60],
    [40, 50],
    [30, 40],
    [25, 35],
    [10, 36],
  ],
  [
    [-18, 35],
    [0, 37],
    [20, 33],
    [33, 27],
    [45, 12],
    [42, -12],
    [33, -25],
    [18, -35],
    [8, -30],
    [-3, -13],
    [-15, 5],
    [-18, 25],
  ],
  [
    [35, 35],
    [40, 55],
    [60, 70],
    [95, 78],
    [130, 70],
    [160, 62],
    [180, 52],
    [165, 42],
    [145, 38],
    [135, 32],
    [120, 20],
    [105, 5],
    [90, 8],
    [78, 25],
    [60, 28],
  ],
  [
    [68, 28],
    [78, 35],
    [90, 25],
    [88, 8],
    [77, 5],
    [70, 16],
  ],
  [
    [130, 32],
    [142, 36],
    [146, 46],
    [138, 43],
  ],
  [
    [112, -11],
    [130, -10],
    [154, -25],
    [145, -42],
    [120, -35],
  ],
  [
    [47, -13],
    [50, -16],
    [49, -25],
    [46, -23],
  ],
]

function isLand(longitude: number, latitude: number): boolean {
  return landmasses.some((polygon) => {
    let inside = false

    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const [currentLongitude, currentLatitude] = polygon[i]
      const [previousLongitude, previousLatitude] = polygon[j]
      const crossesLatitude =
        currentLatitude > latitude !== previousLatitude > latitude
      const crossingLongitude =
        ((previousLongitude - currentLongitude) *
          (latitude - currentLatitude)) /
          (previousLatitude - currentLatitude) +
        currentLongitude

      if (crossesLatitude && longitude < crossingLongitude) {
        inside = !inside
      }
    }

    return inside
  })
}

const landDots: GeoPoint[] = []

for (let latitude = -80; latitude <= 82; latitude += 1.8) {
  for (let longitude = -180; longitude <= 180; longitude += 1.8) {
    if (isLand(longitude, latitude)) {
      landDots.push([longitude, latitude])
    }
  }
}

function drawGlobe(
  canvas: HTMLCanvasElement,
  rotation: number,
  context: CanvasRenderingContext2D,
  dotColor: string
) {
  const { width, height } = canvas.getBoundingClientRect()
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
  const pixelWidth = Math.round(width * pixelRatio)
  const pixelHeight = Math.round(height * pixelRatio)

  if (!width || !height) return

  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth
    canvas.height = pixelHeight
  }

  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
  context.clearRect(0, 0, width, height)

  const size = Math.min(width, height)
  const radius = size * 0.49
  const centerX = width / 2
  const centerY = height / 2
  const radians = Math.PI / 180

  context.save()
  context.beginPath()
  context.arc(centerX, centerY, radius, 0, Math.PI * 2)
  context.clip()

  const project = (longitude: number, latitude: number) => {
    const longitudeRadians = (longitude + rotation) * radians
    const latitudeRadians = latitude * radians
    const cosLatitude = Math.cos(latitudeRadians)

    return {
      x: centerX + radius * cosLatitude * Math.sin(longitudeRadians),
      y: centerY - radius * Math.sin(latitudeRadians),
      depth: cosLatitude * Math.cos(longitudeRadians),
    }
  }

  const drawCurve = (getPoint: (index: number) => GeoPoint, count: number) => {
    context.beginPath()
    let isVisible = false

    for (let i = 0; i <= count; i++) {
      const [longitude, latitude] = getPoint(i)
      const point = project(longitude, latitude)

      if (point.depth > 0) {
        if (isVisible) {
          context.lineTo(point.x, point.y)
        } else {
          context.moveTo(point.x, point.y)
          isVisible = true
        }
      } else {
        isVisible = false
      }
    }

    context.stroke()
  }

  context.strokeStyle = dotColor
  context.lineWidth = Math.max(0.5, size * 0.0015)
  context.globalAlpha = 0.12

  for (let latitude = -60; latitude <= 60; latitude += 30) {
    drawCurve((index) => [index * 2 - 180, latitude], 180)
  }

  for (let longitude = -75; longitude <= 75; longitude += 25) {
    drawCurve((index) => [longitude, index * 2 - 90], 90)
  }

  context.globalAlpha = 1
  const dotSize = Math.max(0.7, size * 0.0026)
  context.fillStyle = dotColor

  for (const [longitude, latitude] of landDots) {
    const point = project(longitude, latitude)

    if (point.depth <= 0) continue

    context.globalAlpha = 0.3 + point.depth * 0.7
    context.fillRect(
      point.x - dotSize / 2,
      point.y - dotSize / 2,
      dotSize,
      dotSize
    )
  }

  context.globalAlpha = 1
  context.restore()

  context.beginPath()
  context.arc(centerX, centerY, radius, 0, Math.PI * 2)
  context.strokeStyle = dotColor
  context.globalAlpha = 0.2
  context.lineWidth = Math.max(0.75, size * 0.002)
  context.stroke()
  context.globalAlpha = 1
}

export default function GlobeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rotation = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')

    if (!canvas || !context) return

    let dotColor = getComputedStyle(canvas).color
    const draw = () => drawGlobe(canvas, rotation.current, context, dotColor)
    draw()

    const observer = new ResizeObserver(draw)
    observer.observe(canvas)
    const updateTheme = () => {
      dotColor = getComputedStyle(canvas).color
      draw()
    }
    const themeObserver = new MutationObserver(() => {
      updateTheme()
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    const colorScheme = window.matchMedia('(prefers-color-scheme: dark)')
    colorScheme.addEventListener('change', updateTheme)

    let frame = 0
    let previousFrameTime = 0
    let previousDrawTime = 0
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const animate = (time: number) => {
      if (previousFrameTime) {
        rotation.current += (time - previousFrameTime) * 0.012
      }

      previousFrameTime = time

      if (time - previousDrawTime >= 1000 / 30) {
        draw()
        previousDrawTime = time
      }

      frame = requestAnimationFrame(animate)
    }

    const updateMotionPreference = () => {
      cancelAnimationFrame(frame)
      previousFrameTime = 0
      previousDrawTime = 0

      if (reducedMotion.matches) {
        draw()
      } else {
        frame = requestAnimationFrame(animate)
      }
    }

    if (!reducedMotion.matches) {
      frame = requestAnimationFrame(animate)
    }

    reducedMotion.addEventListener('change', updateMotionPreference)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      themeObserver.disconnect()
      colorScheme.removeEventListener('change', updateTheme)
      reducedMotion.removeEventListener('change', updateMotionPreference)
    }
  }, [])

  return (
    <canvas ref={canvasRef} className={styles.globeCanvas} aria-hidden="true" />
  )
}
