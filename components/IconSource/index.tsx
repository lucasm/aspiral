'use client'

import Image from 'next/image'
import { useState } from 'react'

import { normalizeId } from '@/utils/normalizeId'
import styles from './IconSource.module.css'

type Props = {
  name: string | undefined
  size?: number
}
/**
 * IconSource component for rendering source icons based on the provided name.
 * If the icon image fails to load = fallback to displaying the first letter of the name.
 * @param name - The name of the source
 * @param size - The size of the icon [defaults to 24]
 * @returns The icon component
 */
const IconSource = ({ name, size = 24 }: Props) => {
  const normalized = name ? normalizeId(name) : ''
  const src = `/images/icons/${normalized}.svg`
  const [failedSrc, setFailedSrc] = useState<string>()

  if (failedSrc === src) {
    const letter = name?.charAt(0).toUpperCase() ?? '?'

    return (
      <svg
        className={styles.fallback}
        width={size}
        height={size}
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg">
        <rect
          className={styles.fallbackBackground}
          width="100"
          height="100"
          rx="50"
        />
        <text
          className={styles.fallbackText}
          x="50%"
          y="58%"
          dominantBaseline="middle"
          textAnchor="middle">
          {letter}
        </text>
      </svg>
    )
  }

  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      className={styles.image}
      onError={() => {
        console.warn('❌ Error image:', src)
        setFailedSrc(src)
      }}
    />
  )
}

export default IconSource
